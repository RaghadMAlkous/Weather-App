import logo from './logo.svg';
import './App.css';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import MyContent from './MyContent';

// import i18n (needs to be bundled ;)) 
import './i18n';

const theme = createTheme({
  typography: {
    fontFamily: "IBM",

  }
});
function App() {
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <MyContent />
      </div>
    </ThemeProvider>
  );
}

export default App;
