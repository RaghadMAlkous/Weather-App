import * as React from 'react';
import axios from 'axios';
import moment from "moment";
import { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import { Button, Typography, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import CloudIcon from '@mui/icons-material/Cloud';
import { useTranslation } from 'react-i18next';
import "moment/min/locales";
moment.locale("ar");

let cancelAxios = null;
export default function MyContent() {
  const { t, i18n } = useTranslation();
  const [dateAndTime, setDateAndTime] = useState("");
  const [city, setCity] = useState("Damascus");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null
  });

  const [locale, setLocale] = useState("ar");
  const direction = locale === "ar" ? "rtl" : "ltr";

  const cities = {
    "Damascus": { lat: 33.510414, lon: 36.278336 },
    "Aleppo": { lat: 36.2021, lon: 37.1343 },
    "Quneitra": { lat: 33.1256, lon: 35.8214 }
  };

  function handleLanguageClick() {
    if (locale === "en") {
      setLocale("ar");
      i18n.changeLanguage("ar");
      moment.locale("ar");
    } else {
      setLocale("en");
      i18n.changeLanguage("en");
      moment.locale("en");
    }
    setDateAndTime(moment().format("MMM Do YY"));
  }

  function handleCityChange(event) {
    setCity(event.target.value);
  }

  useEffect(() => {
    i18n.changeLanguage(locale);
  }, []);

  useEffect(() => {
    setDateAndTime(moment().format("MMM Do YY"));
    const { lat, lon } = cities[city];
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=d2c4d108401adf9f3434eef58e9a4e94`,
        {
          cancelToken: new axios.CancelToken((c) => {
            cancelAxios = c;
          })
        }
      )
      .then(function (response) {
        const responseTemp = Math.round(response.data.main.temp - 273.15);
        const min = Math.round(response.data.main.temp_min - 273.15);
        const max = Math.round(response.data.main.temp_max - 273.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;

        setTemp({
          number: responseTemp,
          description: description,
          min: min,
          max: max,
          icon: `https://openweathermap.org/img/wn/${icon}@2x.png`
        });
      })
      .catch(function (error) {
        console.log(error);
      });

    return () => {
      if (cancelAxios) cancelAxios();
    };
  }, [city]);

  return (
    <>

      <FormControl style={{ width: "200px", marginTop: "40px", color: "white", borderRadius: "5px", marginLeft: "80%" }}>
        <InputLabel>{t("Select City")}</InputLabel>
        <Select value={city} onChange={handleCityChange}>
          {Object.keys(cities).map((cityName) => (
            <MenuItem key={cityName} value={cityName}>{t(cityName)}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <Container maxWidth="sm">
        <div style={{ height: "90vh", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>

          <div style={{ background: "rgb(28 52 91 / 36%)", color: "white", padding: "10px", borderRadius: "15px", width: "100vh", height: "52vh" }} dir={direction}>
            <div>
              <div style={{ display: "flex", alignItems: "end", justifyContent: "start" }}>
                <Typography variant="h2" style={{ marginRight: "20px", fontWeight: "500" }}>{t(city)}</Typography>
                <Typography variant="h5" style={{ marginRight: "20px", fontWeight: "300" }}> {dateAndTime} </Typography>
              </div>
            </div>
            <hr />
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                  <Typography variant="h1" style={{ textAlign: "right", fontWeight: "600" }}>{temp.number}</Typography>
                  <img src={temp.icon} alt="Weather icon" style={{ width: "100px", height: "100px" }} />
                </div>
                <Typography variant="h6"> {t(temp.description)}</Typography>
                <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
                  <h5> {t("min")}: {temp.min}</h5>
                  <h5 style={{ margin: "0px 5px" }}>|</h5>
                  <h5> {t("max")}: {temp.max}</h5>
                </div>
              </div>
              <CloudIcon style={{ fontSize: "200px", color: "white" }} />
            </div>
          </div>
          <div dir={direction} style={{ width: "100%", color: "white", display: "flex", justifyContent: "end", marginTop: "20px" }}>
            <Button variant="text" style={{ color: "white", fontWeight: "400" }} onClick={handleLanguageClick}>
              {locale === "en" ? "Arabic" : "انجليزي"}
            </Button>
          </div>
        </div>
      </Container>
    </>

  );
}
