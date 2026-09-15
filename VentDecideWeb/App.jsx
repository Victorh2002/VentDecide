import HomeScreen from "./src/screens/HomeScreen"
import axios from 'axios';

import { DarkThemeProvider } from "./src/contexts/DarkThemeContext";

const App = () => {
    axios.defaults.withCredentials = true;
    return (
        <DarkThemeProvider>
            <HomeScreen/>
        </DarkThemeProvider>
    );
}

export default App;