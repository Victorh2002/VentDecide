import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/authService'
import { useNetworkStatus } from '../hooks/useNetworkStatus';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const isConnected = useNetworkStatus();

    const setAuthHeader = (token) => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }

    const login = async (email, password) => {
        if (!isConnected) {
            Alert.alert("Sem Conexão", "Por favor, verifique sua conexão com a internet e tente novamente.");
            return; 
        }

        try {
            console.log("Tentando fazer login para:", email);
            const response = await authService.login(email, password);
            
            const newToken = response.data.token
            console.log(newToken);
            setToken(newToken);
            setAuthHeader(newToken);
            await AsyncStorage.setItem('userToken', newToken);
        } catch (error) {
            throw error;
        }
    };

    const logout = async () => {
        setToken(null);
        setAuthHeader(null);
        await AsyncStorage.removeItem('userToken'); 
    };

    const isLoggedIn = async () => {
        try {
            const storedToken = await AsyncStorage.getItem('userToken');

            if (storedToken) {
                const decodedToken = jwtDecode(storedToken);

                if (decodedToken.exp * 1000 < Date.now()) {
                    console.log("Token expirado, limpando...");
                    await AsyncStorage.removeItem('userToken'); 
                    setToken(null);
                    setAuthHeader(null);
                } else {
                    setToken(storedToken);
                    setAuthHeader(storedToken);
                }
            }
        } catch (e) {
            console.log(`Erro ao verificar token: ${e}`);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        isLoggedIn();
    }, []);


    return (
        <AuthContext.Provider value={{ token, isLoading, setAuthHeader, login, logout, isLoggedIn }}>
            {children}
        </AuthContext.Provider>
    );
};