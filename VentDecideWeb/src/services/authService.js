import axios from 'axios';

const API_URL = 'https://api.ventdecide.com.br/api/user';

axios.defaults.withCredentials = true;

const cadastrar = (dadosCadastro) => {
    return axios.post(`${API_URL}/cadastro`, dadosCadastro);
};

const login = (email, password) => {
    return axios.post(`${API_URL}/login`, { email, password });
};

const forgotPassword = (email) => {
    return axios.post(`${API_URL}/forgot-password`, { email });
};

const resetPassword = (dadosResetPassword) => {
    return axios.post(`${API_URL}/reset-password`, dadosResetPassword);
};

const verify = () => {
    return axios.get(`${API_URL}/verify`);
};

const verifyToken = (token) => {
    return axios.post(`${API_URL}/verify-token`, token);
};

const logout = () => {
    return axios.get(`${API_URL}/logout`);
};


export const authService = {
    cadastrar,
    login,
    forgotPassword,
    resetPassword,
    verify,
    verifyToken,
    logout
};