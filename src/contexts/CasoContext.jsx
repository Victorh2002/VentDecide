// Em: src/contexts/CasoContext.jsx

import React, { createContext, useState } from 'react'; // Remova o useEffect daqui
import { casoService } from '../services/casoService';

export const CasoContext = createContext();

export const CasoProvider = ({ children }) => {
    const [casos, setCasos] = useState([]);
    const [casoAtual, setCasoAtual] = useState({});
    const [isLoadingCasos, setIsLoadingCaso] = useState(false); 

    const todosCasos = async () => {
        setIsLoadingCaso(true); 
        try {
            const response = await casoService.todosCasos();
            setCasos(response.data);
        } catch (error) {
            console.error("Erro ao buscar casos no contexto:", error);
            setCasos([]); 
        } finally {
            setIsLoadingCaso(false); 
        }
    };

    const carregarCaso = (caso) => {
        setCasoAtual(caso);
    }

    const limparCaso = () => {
        setCasoAtual({});
    }

    const deletarCaso = async (idCaso) => {
        setIsLoadingCaso(true); 
        try {
            const response = await casoService.deletarCaso(idCaso);
        } catch (error) {
            console.error("Erro ao deletar casos no contexto:", error);
        } finally {
            todosCasos();
            setIsLoadingCaso(false); 
        }
    };

    return (
        <CasoContext.Provider value={{ casos, casoAtual, isLoadingCasos, todosCasos, deletarCaso, carregarCaso, limparCaso }}>
            {children}
        </CasoContext.Provider>
    );
};