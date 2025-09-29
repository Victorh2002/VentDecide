// Em: src/contexts/CasoContext.jsx

import React, { createContext, useState } from 'react'; // Remova o useEffect daqui
import { casoService } from '../services/casoService';

export const CasoContext = createContext();

const CASO_INICIAL = {
    id: null,
    caseName: '',
    // --- Tela: Identificação do Paciente ---
    patientIdentifier: '',
    birthDate: null,
    gender: '',
    principalDiagnosis: '',
    height: null,
    previousConditions: [],
    otherConditions: '',
    sedationBlocker: false,
    // --- Tela: Motivos da Intubação ---
    intubationReasons: [],
    otherIntubationReason: '',
    // --- Tela: Gasometria ---
    ph: null,
    paco2: null,
    pao2: null,
    hco3: null,
    be: null,
    sao2: null,
    na: null,
    cl: null,
    fio2_gasometry: null,
    // --- Tela: Parâmetros Ventilatórios ---
    ventilationMode: '',
    vt_vcv: null,
    flow_vcv: null,
    ti_vcv: null,
    pip_pcv: null,
    ti_pcv: null,
    ps_psv: null,
    peep_psv: null,
    rr: null,
    peep: null,
    fio2_ventilation: null,
    trigger: '',
};

export const CasoProvider = ({ children }) => {
    const [casos, setCasos] = useState([]);
    const [casoAtual, setCasoAtual] = useState(CASO_INICIAL);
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
        const casoTratado = { ...caso };

        if (casoTratado.birthDate && typeof casoTratado.birthDate === 'string') {
            casoTratado.birthDate = new Date(casoTratado.birthDate);
        }
        
        setCasoAtual({ ...CASO_INICIAL, ...casoTratado });
    }

    const limparCaso = () => {
        setCasoAtual(CASO_INICIAL);
    }

    const deletarCaso = async (idCaso) => {
        setIsLoadingCaso(true); 
        try {
            await casoService.deletarCaso(idCaso);
            await todosCasos();
        } catch (error) {
            console.error("Erro ao deletar casos no contexto:", error);
        } finally {
            setIsLoadingCaso(false); 
        }
    };

    const atualizarCaso = async (idCaso) => {
        setIsLoadingCaso(true);
        try {
            const dadosParaEnviar = { ...casoAtual };
            delete dadosParaEnviar.id;

            const camposNumericos = [
                'height', 'ph', 'paco2', 'pao2', 'hco3', 'be', 'sao2', 'na', 'cl',
                'fio2_gasometry', 'pao2Fio2Ratio', 'anionGap', 'vt_vcv', 'flow_vcv',
                'ti_vcv', 'pip_pcv', 'ti_pcv', 'ps_psv', 'peep_psv', 'rr', 'peep',
                'fio2_ventilation'
            ];

            camposNumericos.forEach(campo => {
                const valor = dadosParaEnviar[campo];
                if (typeof valor === 'string' && valor.trim() !== '') {
                    dadosParaEnviar[campo] = parseFloat(valor.replace(',', '.'));
                } else if (valor === '' || valor === undefined) {
                    dadosParaEnviar[campo] = null;
                }
            });

            await casoService.atualizarCaso(idCaso, dadosParaEnviar);
            await todosCasos();

        } catch (error) {
            console.error("Erro ao salvar caso no contexto:", error.response?.data || error.message);
            throw error;
        } finally {
            setIsLoadingCaso(false);
        }
    }
    
    const inserirCaso = async () => {
        try {
            const dadosParaEnviar = { ...casoAtual };
            delete dadosParaEnviar.id;

            const camposNumericos = [
                'height', 'ph', 'paco2', 'pao2', 'hco3', 'be', 'sao2', 'na', 'cl',
                'fio2_gasometry', 'pao2Fio2Ratio', 'anionGap', 'vt_vcv', 'flow_vcv',
                'ti_vcv', 'pip_pcv', 'ti_pcv', 'ps_psv', 'peep_psv', 'rr', 'peep',
                'fio2_ventilation'
            ];

            camposNumericos.forEach(campo => {
                const valor = dadosParaEnviar[campo];
                if (typeof valor === 'string' && valor.trim() !== '') {
                    dadosParaEnviar[campo] = parseFloat(valor.replace(',', '.'));
                } else if (valor === '' || valor === undefined) {
                    dadosParaEnviar[campo] = null;
                }
            });

            await casoService.inserirCaso(dadosParaEnviar);
            await todosCasos();

        } catch (error) {
            console.error("Erro ao salvar caso no contexto:", error.response?.data || error.message);
            throw error;
        } finally {
            setIsLoadingCaso(false);
        }
    }

    const atualizarDadosCaso = (novosDados) => {
        setCasoAtual(prevState => ({
            ...prevState,
            ...novosDados 
        }));
    };

    return (
        <CasoContext.Provider value={{ casos, casoAtual, isLoadingCasos, todosCasos, deletarCaso, carregarCaso, limparCaso, atualizarDadosCaso, atualizarCaso, inserirCaso }}>
            {children}
        </CasoContext.Provider>
    );
};