import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const change = async () => {
            console.log(await AsyncStorage.getItem('darkMode'));
            const darkModeStorage = await AsyncStorage.getItem('darkMode');
            darkModeStorage === "true" ? setDarkMode(true) : setDarkMode(false);
            setDarkMode(await AsyncStorage.getItem('darkMode'))
        }
        change();
    },[]);

    const changeMode = async () => {
        setDarkMode(!darkMode);
        darkMode === true ? await AsyncStorage.setItem('darkMode', "true") : await AsyncStorage.setItem('darkMode', "false");;
    }

    return (
        <ThemeContext.Provider value={{ darkMode, changeMode }}>
            {children}
        </ThemeContext.Provider>
    );
};