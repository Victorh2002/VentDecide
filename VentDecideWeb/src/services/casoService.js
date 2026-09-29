import axios from 'axios';

const API_URL = 'https://api.ventdecide.com.br/api/caseStudy';

axios.defaults.withCredentials = true;

const todosCasos = () => {
    return axios.get(`${API_URL}`);
};

const deletarCaso = (idCaso) => {
    return axios.delete(`${API_URL}/${idCaso}`);
};

const atualizarCaso = (idCaso, caso) => {
    return axios.put(`${API_URL}/${idCaso}`, caso);
}

const inserirCaso = (caso) => {
    return axios.post(`${API_URL}/`, caso);
}

export const casoService = {
    todosCasos,
    deletarCaso,
    atualizarCaso,
    inserirCaso
};