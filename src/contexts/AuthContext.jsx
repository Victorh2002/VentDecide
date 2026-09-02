import React, { createContext, useState, useEffect } from 'react';
import { Alert } from 'react-native';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/authService'
import { checkNetworkConnectivity } from '../utils/networkStatus';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [isLoadingAuth, setIsLoadingAuth] = useState(true);

    const setAuthHeader = (token) => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }

    const login = async (email, password) => {
        const connected = await checkNetworkConnectivity();
        if (!connected) {
            Alert.alert("Sem Conexão", "Por favor, verifique sua conexão com a internet e tente novamente.");
            return; 
        }

        try {
            const response = await authService.login(email, password);
            
            const newToken = response.data.token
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
            setIsLoadingAuth(false);
        }
    };

    useEffect(() => {
        isLoggedIn();
    }, []);

    return (
        <AuthContext.Provider value={{ token, isLoadingAuth, setAuthHeader, login, logout, isLoggedIn }}>
            {children}
        </AuthContext.Provider>
    );
};