import { createContext, useState, useEffect } from 'react';
import { coloursLightMode, coloursDarkMode } from '../utils/colours';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
    spacing: 1
})

export const DarkThemeContext = createContext();

export const DarkThemeProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(false);
    const [isLoadingTheme, setIsLoadingTheme] = useState(false);
    const [colours, setColours] = useState(coloursLightMode);

    useEffect(() => {
        const loadTheme = async () => {
            const darkModeStorage = localStorage.getItem('darkMode');
            darkModeStorage == "true" ? setDarkMode(true) : setDarkMode(false);
            setColours(darkModeStorage == "true" ? coloursDarkMode : coloursLightMode);
            setIsLoadingTheme(false);
        }
        loadTheme();
    },[]);

    const changeMode = async () => {
        const nextMode = !darkMode;
        setDarkMode(nextMode);
        setColours(nextMode ? coloursDarkMode : coloursLightMode);
        localStorage.setItem('darkMode', JSON.stringify(nextMode));
    }

    const getColourElement = (element) => {
        return colours[element];
    };

    return (
        <ThemeProvider theme={theme}>
            <DarkThemeContext.Provider value={{ darkMode, isLoadingTheme, changeMode, getColourElement }}>
                {children}
            </DarkThemeContext.Provider>
        </ThemeProvider>
    );
};