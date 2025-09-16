import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Cria o "cofre" (o Contexto)
export const AuthContext = createContext();

// 2. Cria o componente "Provedor" que vai gerenciar os dados
export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const setAuthHeader = (token) => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }

    const login = async (email, password) => {
        try {
            const response = await axios.post("https://electric-amoeba-light.ngrok-free.app/api/user/login", {
                email: email, 
                password: password
            });
            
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

                print(storedToken);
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

        console.log("teste");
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