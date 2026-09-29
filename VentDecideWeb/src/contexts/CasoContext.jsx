import { createContext, useState } from 'react';
import { casoService } from '../services/casoService';

export const CasoContext = createContext();

const CASO_INICIAL = {
    id: null,
    caseName: '',
    // --- Tela: Identificação do Paciente ---
    patientIdentifier: '',
    birthDate: null,
    gender: 'feminino',
    principalDiagnosis: '',
    height: null,
    previousConditions: [],
    otherConditions: '',
    sedationBlocker: false,
    // --- Tela: Motivos da Intubação ---
    intubationReasons: 'Insuficiência respiratória hipoxêmica',
    otherIntubationReason: '',
    // --- Tela: Gasometria ---
    ph: null,
    paco2: null,
    pao2: null,
    hco3: null,
    be: null,
    sao2: null,
    fio2_gasometry: null,
    pao2Fio2Ratio: null,
    acidBaseStatus: '',
    hipoxemia: '',
    // --- Tela: Ânion Gap ---
    na: null,
    cl: null,
    albumin: null,
    anionGap: null,
    anionGapCorrected: null,
    // --- Tela: Parâmetros Ventilatórios ---
    ventilationMode: '',
    vt: null,
    flow_vcv: null,
    ti: null,
    pip_pcv: null,
    ps_psv: null,
    ciclagem: '',
    riseTime: null,
    ppico: null,
    pplato: null,
    rr: null,
    peep: null,
    fio2_ventilation: null,
    trigger: '',
    dp: null,
};

export const CasoProvider = ({ children }) => {
    const [casos, setCasos] = useState([]);
    const [casoAtual, setCasoAtual] = useState(CASO_INICIAL);
    const [isLoadingCasos, setIsLoadingCaso] = useState(false);    
    const [pdfPath, setPdfPath] = useState(null);
    
    const todosCasos = async () => {
        setIsLoadingCaso(true); 
        try {
            const response = await casoService.todosCasos();
            setCasos(response.data);
        } catch (error) {
            console.log(error);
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
                'fio2_gasometry', 'ppico', 'pplato', 'pao2Fio2Ratio', 'albumin', 'anionGap', 'anionGapCorrected', 
                'vt', 'flow_vcv', 'ti', 'pip_pcv', 'ps_psv', 'riseTime',
                'rr', 'peep', 'fio2_ventilation', 'dp'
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
                'fio2_gasometry', 'ppico', 'pplato', 'pao2Fio2Ratio', 'albumin', 'anionGap', 'anionGapCorrected', 
                'vt', 'flow_vcv', 'ti', 'pip_pcv', 'ps_psv', 'riseTime', 
                'rr', 'peep', 'fio2_ventilation', 'dp'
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

    const handleDecimal = (numero) => {
        if (typeof numero === "string" && numero.search(",") === 1) {
            return numero.replace(",", ".");
        } else return numero;
    };

    return (
        <CasoContext.Provider value={{ casos, casoAtual, isLoadingCasos, pdfPath, setPdfPath, todosCasos, deletarCaso, carregarCaso, limparCaso, atualizarDadosCaso, atualizarCaso, inserirCaso, handleDecimal }}>
            {children}
        </CasoContext.Provider>
    );
};