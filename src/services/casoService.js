import axios from 'axios';

const API_URL = 'https://electric-amoeba-light.ngrok-free.app/api/caseStudy';

const todosCasos = () => {
    return axios.get(`${API_URL}`);
};

const deletarCaso = (idCaso) => {
    return axios.delete(`${API_URL}/${idCaso}`);
};

export const casoService = {
    todosCasos,
    deletarCaso
};