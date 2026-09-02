import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { coloursLightMode, coloursDarkMode } from '../utils/colours';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(false);
    const [isLoadingTheme, setIsLoadingTheme] = useState(false);
    const [colours, setColours] = useState(coloursLightMode);

    useEffect(() => {
        const loadTheme = async () => {
            const darkModeStorage = await AsyncStorage.getItem('darkMode');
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
        await AsyncStorage.setItem('darkMode', JSON.stringify(nextMode));
    }

    const getColourElement = (element) => {
        return colours[element];
    };

    return (
        <ThemeContext.Provider value={{ darkMode, isLoadingTheme, changeMode, getColourElement }}>
            {children}
        </ThemeContext.Provider>
    );
};