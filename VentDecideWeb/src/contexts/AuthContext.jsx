import { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoadingAuth, setIsLoadingAuth] = useState(true);

    const login = async (email, password) => {
        try {
            const response = await authService.login(email, password);
            return response
        } catch (error) {
            throw error;
        }
    };

    const logout = async () => {
        try {
            const response = await authService.logout();
            return response
        } catch (error) {
            throw error;
        }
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
        // isLoggedIn();
    }, []);

    return (
        <AuthContext.Provider value={{ isLoadingAuth, login, logout, isLoggedIn }}>
            {children}
        </AuthContext.Provider>
    );
};