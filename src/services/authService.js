import axios from 'axios';

const API_URL = 'https://electric-amoeba-light.ngrok-free.app/api/user';

const cadastrar = (dadosCadastro) => {
    return axios.post(`${API_URL}/cadastro`, dadosCadastro);
};

const login = (email, password) => {
    return axios.post(`${API_URL}/login`, { email, password });
};

const forgotPassword = (email) => {
    return axios.post(`${API_URL}/forgot-password`, { email });
}

const resetPassword = (dadosResetPassword) => {
    return axios.post(`${API_URL}/reset-password`, dadosResetPassword);
}

export const authService = {
    cadastrar,
    login,
    forgotPassword,
    resetPassword
};