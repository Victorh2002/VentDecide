import React, { createContext, useState } from 'react';
import axios from 'axios';

// 1. Cria o "cofre" (o Contexto)
export const AuthContext = createContext();

// 2. Cria o componente "Provedor" que vai gerenciar os dados
export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const setAuthHeader = (token) => {
        if (token) {
            // Configura o axios para enviar o token em TODAS as futuras requisições
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            // Remove o cabeçalho se o usuário fizer logout
            delete axios.defaults.headers.common['Authorization'];
        }
    }

    const login = async (email, password) => {
        const response = await axios.post("https://electric-amoeba-light.ngrok-free.app/api/user/login", {
            email: email, 
            password: password
        });
        
        setToken(response.data.token);
    }

    // Disponibiliza a variável 'count' e a função 'increment' para os filhos
    return (
        <AuthContext.Provider value={{ token, isLoading, setAuthHeader, login }}>
            {children}
        </AuthContext.Provider>
    );
};