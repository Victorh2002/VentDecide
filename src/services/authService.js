import axios from 'axios';

const API_URL = 'http://electric-amoeba-light.ngrok-free.app/api/user';

const cadastrar = (dadosDoCadastro) => {
    return axios.post(`${API_URL}/cadastro`, dadosDoCadastro);
};

const login = (email, password) => {
    return axios.post(`${API_URL}/login`, { email, password });
};

export const authService = {
    cadastrar,
    login,
};