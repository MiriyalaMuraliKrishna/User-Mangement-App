import { useState } from 'react';
import './Css/Style.css?v1111';
import AppRoutes from './Routes/Route';
import themeContext from './myContext';


function App() {
  const [theme, setTheme] = useState(true)
  return (
    <div className="App">
      <themeContext.Provider value={theme}>
        <AppRoutes />

      </themeContext.Provider>
    </div>
  );
}

export default App;
