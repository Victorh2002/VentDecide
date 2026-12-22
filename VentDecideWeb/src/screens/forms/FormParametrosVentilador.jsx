import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { jsPDF } from "jspdf";
import PdfjsViewerElement from "pdfjs-viewer-element";
import '../../assets/Roboto-Regular-normal';
import logo from '../../assets/logoventdecide.png'
import { MenuItem } from '@mui/material';
import InputTexto from '../../components/InputTexto'
import Botao from '../../components/Botao';
import MenuOpcoes from '../../components/MenuOpcoes';
import BotaoVoltar from '../../components/BotaoVoltar';
import DialogComponent from '../../components/DialogComponent';
import { CasoContext } from '../../contexts/CasoContext';
import { DarkThemeContext } from '../../contexts/DarkThemeContext';
import { calculosService } from '../../utils/calculosService';

const modoVentilatorio = [
    { label: 'VCV', value: 'vcv' },
    { label: 'PCV', value: 'pcv' },
    { label: 'PSV', value: 'psv' },
];

export function FormParametrosVentilador(){
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const { casoAtual, atualizarDadosCaso, limparCaso, inserirCaso, atualizarCaso, handleDecimal } = useContext(CasoContext);
    const { getColourElement } = useContext(DarkThemeContext);
    const [suggestionText, setSuggestionText] = useState('');
    const [suggestedProtocol, setSuggestedProtocol] = useState({
        vtMin: null,
        vtMax: null,
        rrMin: null,
        rrMax: null,
        peepMin: null,
        peepMax: null,
        tiMin: null,
        tiMax: null
    });

    const initialStateSuggestionsHelpertext = {
        vt: "Campo Obrigatório",
        rr: "Campo Obrigatório",
        peep: "Campo Obrigatório",
        ti: "Campo Obrigatório"
    };

    const [suggestionsHelpertext, setSuggestionsHelpertext] = useState(initialStateSuggestionsHelpertext);
    const [pdf, setPdf] = useState('');
    const [pdfBlob, setPdfBlob] = useState('');
    const [dp, setDp] = useState(casoAtual.dp);

    const [visible, setVisible] = useState(false);
    const [textDialog, setTextDialog] = useState({
        title: '',
        text: '',
        action: ''
    });

    const initialErrorStateVcv = {
        vt: null,
        rr: null,
        flow_vcv: null,
        ti: null,
        peep: null,
        fio2_ventilation: null,
        trigger: null,
        ppico: null,
        pplato: null,
    }

    const initialErrorStatePcv = {
        pip_pcv: null,
        rr: null,
        ti: null,
        peep: null,
        fio2_ventilation: null,
        trigger: null,
        ppico: null,
        pplato: null,
    }

    const initialErrorStatePsv = {
        ps_psv: null,
        rr: null,
        peep: null,
        fio2_ventilation: null,
        trigger: null,
        ciclagem: null,
        riseTime: null
    }

    const [errors, setErrors] = useState(initialErrorStateVcv);

    const [dimensions, setDimensions] = useState({
        height: window.innerHeight,
        width: window.innerWidth,
    });

    const navigate = useNavigate();

    const styles = {
        /** @type {import('react').CSSProperties} */
        background: {
            minHeight: '100vh',
            height: 'fit-content',
            backgroundColor: getColourElement('background')
        },
        /** @type {import('react').CSSProperties} */
        backgroundLandscape: {
            display: 'flex',
            height: '100vh',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: getColourElement('background')
        },
        /** @type {import('react').CSSProperties} */
        container: {
            marginRight: 30,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
        },
        /** @type {import('react').CSSProperties} */
        botaoMenu: {
            color: getColourElement('iconButton'),
            backgroundColor: getColourElement('iconButtonBackground'),
            width: windowWidth * 0.13,
            height: windowWidth * 0.13,
            minWidth: 0,
            top: 20,
            left: windowWidth - 65,
            position: 'fixed',
            padding: 0,
            borderRadius: 50,
            zIndex: 99,
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                width: windowWidth * 0.13,
                height: windowWidth * 0.13,
                color: getColourElement('ripple')
            },
            /** @type {import('react').CSSProperties} */
            '.MuiSvgIcon-root': {
                width: windowWidth * 0.07,
                height: windowWidth * 0.07,
            },
        },
        /** @type {import('react').CSSProperties} */
        containerBotao: {
            display: 'flex'
        },
        /**@type {import('react').CSSProperties} */
        botao: {
            borderRadius: 1,
            margin: '0 auto',
            justifyContent: 'center',
            marginTop: 15,
            marginBottom: 15,
            // '&:hover': {
            //     backgroundColor: '#2b4bb3'
            // },
            textTransform: 'none',
            width: '90%',
            color: 'white',
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                color: getColourElement('ripple')                   //Classe do efeito "ripple" do botão
            }
        },
        /** @type {import('react').CSSProperties} */
        botaoVoltar: {
            color: getColourElement('iconButton'),
            backgroundColor: getColourElement('iconButtonBackground'),
            width: windowWidth * 0.13,
            height: windowWidth * 0.13,
            minWidth: 0,
            top: 20,
            right: windowWidth - 65,
            position: 'fixed',
            padding: 0,
            borderRadius: 50,
            zIndex: 99,
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                width: windowWidth * 0.13,
                height: windowWidth * 0.13,
                color: getColourElement('ripple')
            },
            /** @type {import('react').CSSProperties} */
            '.MuiSvgIcon-root': {
                width: windowWidth * 0.07,
                height: windowWidth * 0.07,
            },
        },
        /** @type {import('react').CSSProperties} */
        title: {
            fontSize: 26,
            fontWeight: "bold",
            width: '100%',
            marginBottom: 0,
            marginTop: 90,
            marginLeft: 30,
            color: getColourElement('text')
        },
        /** @type {import('react').CSSProperties} */
        titleContainer: {
            display: 'flex',
            overflowWrap: 'break-word',
            wordBreak: 'break-word',
            hyphens: 'auto',
            justifyContent: 'space-between',
            marginTop: 90,
            marginLeft: 30,
        },
        /** @type {import('react').CSSProperties} */
        textDados: {
            fontSize: 16,
            marginTop: 20,
            marginBottom: 0,
            whiteSpace: 'pre-line',
            color: getColourElement('text')
        },
        /** @type {import('react').CSSProperties} */
        inputTexto: {
            /** @type {import('react').CSSProperties} */
            '.MuiOutlinedInput-root': {                             //Classe do elemento raiz do Input
                /** @type {import('react').CSSProperties} */
                '&.Mui-focused fieldset': {
                    borderColor: getColourElement('outlineInput')   //Classe do Input focado
                },
                /** @type {import('react').CSSProperties} */
                '& fieldset': {
                    borderColor: getColourElement('placeholder'),   //Classe do Input não focado
                },
                /** @type {import('react').CSSProperties} */
                '& input': {
                    backgroundColor: getColourElement('input'),     //Classe do Conteúdo do Input
                    color: getColourElement('inputText')
                }
            },
            /** @type {import('react').CSSProperties} */
            'label.Mui-focused': {
                color: getColourElement('outlineInput')             //Classe do label focado
            },
            /** @type {import('react').CSSProperties} */
            'label': {
                color: getColourElement('placeholder')              //Classe do label não focado
            },
            marginTop: 30,
            marginLeft: 30,
            width: '80%'
        },
        /** @type {import('react').CSSProperties} */
        resultTitle: { 
            fontWeight: 'bold',
            fontSize: 18, 
            marginBottom: 5,
            marginTop: 0,
            color: getColourElement('text')
        },
        /** @type {import('react').CSSProperties} */
        resultsContainer: { 
            marginTop: 10, 
            padding: 15, 
            borderRadius: 8 ,
            border: '1px solid',
            marginLeft: 30,
            marginRight: 30,
            marginBottom: 10,
            borderColor: getColourElement('reusultBoxBorder'),
            backgroundColor: getColourElement('reusultBoxBackground')
        },
        /** @type {import('react').CSSProperties} */
        suggestionContainer: { 
            marginTop: 15, 
            padding: 15, 
            borderRadius: 8 ,
            border: '1px solid',
            marginLeft: 30,
            borderColor: getColourElement('reusultBoxBorder'),
            backgroundColor: getColourElement('reusultBoxBackground')
        },
        /** @type {import('react').CSSProperties} */
        text: {
            fontSize: 18,
            marginTop: 30,
            marginBottom: 0,
            marginLeft: 30,
            color: getColourElement('text')
        },
        /** @type {import('react').CSSProperties} */
        inputSelect: {
            /** @type {import('react').CSSProperties} */
            '.MuiOutlinedInput-root': {                             //Classe do elemento raiz do Input
                /** @type {import('react').CSSProperties} */
                '&.Mui-focused fieldset': {
                    borderColor: getColourElement('outlineInput')   //Classe do Input focado
                },
                /** @type {import('react').CSSProperties} */
                '& fieldset': {
                    borderColor: getColourElement('placeholder'),   //Classe do Input não focado
                },
                /** @type {import('react').CSSProperties} */
                '& div': {
                    backgroundColor: getColourElement('input'),     //Classe do Conteúdo do Input (no caso com o select é refenrente a um div)
                    color: getColourElement('inputText')
                },
                /** @type {import('react').CSSProperties} */
                '& svg': {
                    color: getColourElement('inputText')
                },
            },
            /** @type {import('react').CSSProperties} */
            '.MuiInputLabel-root': {
                color: getColourElement('placeholder'),             //Classe do label não focado
                /** @type {import('react').CSSProperties} */
                '&.Mui-focused': {
                    color: getColourElement('outlineInput')
                },
            },
            /** @type {import('react').CSSProperties} */
            '.MuiTextField-select': {
                color: 'red',
            },
            marginTop: 20,
            marginLeft: 30,
            width: '80%'
        },
    };

    window.addEventListener("resize", () => {
        setDimensions({
            height: window.innerHeight,
            width: window.innerWidth
        })
    });

    const handlePDF = () => {
        let dadosParametrosVentilatorios;
        let errorsAux;

        if (casoAtual.ventilationMode === 'vcv') {
            dadosParametrosVentilatorios = {
                vt: casoAtual.vt,
                rr: casoAtual.rr,
                flow_vcv: casoAtual.flow_vcv,
                ti: casoAtual.ti,
                peep: casoAtual.peep,
                fio2_ventilation: casoAtual.fio2_ventilation,
                trigger: casoAtual.trigger,
                ppico: casoAtual.ppico,
                pplato: casoAtual.pplato,
            }
            setErrors(initialErrorStateVcv);
            errorsAux = initialErrorStateVcv;
        } else if (casoAtual.ventilationMode === 'pcv') {
            dadosParametrosVentilatorios = {
                pip_pcv: casoAtual.pip_pcv,
                rr: casoAtual.rr,
                ti: casoAtual.ti,
                peep: casoAtual.peep,
                fio2_ventilation: casoAtual.fio2_ventilation,
                trigger: casoAtual.trigger,
                ppico: casoAtual.ppico,
                pplato: casoAtual.pplato,
            }
            setErrors(initialErrorStatePcv);
            errorsAux = initialErrorStatePcv;
        } else {
            dadosParametrosVentilatorios = {
                ps_psv: casoAtual.ps_psv,
                rr: casoAtual.rr,
                peep: casoAtual.peep,
                fio2_ventilation: casoAtual.fio2_ventilation,
                trigger: casoAtual.trigger,
                ciclagem: casoAtual.ciclagem,
                riseTime: casoAtual.riseTime
            }
            setErrors(initialErrorStatePsv);
            errorsAux = initialErrorStatePsv;
        }

        let temErro = false;

        for (const dado in dadosParametrosVentilatorios) {
            if (!dadosParametrosVentilatorios[dado]) {
                errorsAux[dado] = true;
                temErro = true;
            }
        }

        setErrors(errorsAux)

        if (temErro) {
            setTextDialog({
                title: 'Erro',
                text: 'Tem um ou mais campos em branco, preencha todos para fazer gerar o PDF.',
                action: ''
            })
            handleVisibleDialog();
            return;
        }

        const doc = new jsPDF();

        const dicionarioCampos = {
            caseName: "Nome do Caso",
            patientIdentifier: "Código de Prontuário",
            birthDate: "Data de Nascimento",
            gender: "Gênero",
            principalDiagnosis: "Diagnóstico Principal",
            height: "Altura (cm)",
            previousConditions: "Condições Prévias",
            otherConditions: "Outras Condições",
            sedationBlocker: "Uso de Sedação/Bloqueador",
            intubationReasons: "Motivos da Intubação",
            otherIntubationReason: "Outro Motivo de Intubação",
            ph: "pH",
            paco2: "PaCO₂ (mmHg)",
            pao2: "PaO₂ (mmHg)",
            hco3: "HCO₃⁻ (mEq/L)",
            be: "Excesso de Base (BE)",
            sao2: "SaO₂ (%)",
            fio2_gasometry: "FiO₂ da Gasometria (%)",
            pao2Fio2Ratio: "Relação PaO₂/FiO₂",
            acidBaseStatus: "Interpretação Ácido-Base",
            hipoxemia: 'Interpretação da Hipoxemia',
            albumin: "Albumina",
            na: "Sódio (Na⁺)",
            cl: "Cloro (Cl⁻)",
            anionGap: "Gap Aniônico",
            anionGapCorrected: "Gap Aniônico Corrigido",
            ventilationMode: "Modo Ventilatório",
            vt: "Volume Corrente (VT)",
            flow_vcv: "Fluxo (VCV)",
            ti: "Tempo Inspiratório (Ti)",
            pip_pcv: "Pressão Inspiratória",
            ps_psv: "Pressão de Suporte",
            ppico: "Ppico (cmH₂O)",
            pplato: "Pplato (cmH₂O)",
            ciclagem: "Ciclagem (%)",
            riseTime: "Rise Time",
            rr: "Frequência Respiratória (RR)",
            peep: "PEEP (cmH₂O)",
            fio2_ventilation: "FiO₂ do Ventilador (%)",
            trigger: "Disparo (Trigger)",
            dp: "Driving Pressure (ΔP)"
        };

        doc.setFont("Roboto-Regular"); 
        doc.setFontSize(12);

        let currentY = 10; // Posição Y inicial
        const lineSpacing = 10;

        // 1. INSERÇÃO DO LOGÓTIPO
        doc.addImage(logo, 'PNG', 10, currentY, 25, 25);
        currentY += 35; // Desce o cursor Y para o texto começar abaixo da imagem

        // Função auxiliar para imprimir texto
        const imprimirLinha = (texto, isTitulo = false) => {
            if (currentY > 270) {
                doc.addPage();
                currentY = 20;
            }
            if (isTitulo) {
                currentY += 5; 
                doc.setFontSize(16);
            } else {
                doc.setFontSize(12);
            }
            doc.text(texto, 10, currentY);
            currentY += isTitulo ? 12 : lineSpacing; 
        };

        // 2. FUNÇÃO AUXILIAR PARA A LINHA DE SEPARAÇÃO (<hr>)
        const imprimirSeparador = () => {
            if (currentY > 270) {
                doc.addPage();
                currentY = 20;
            }
            // doc.setDrawColor(200, 200, 200); // Define uma cor cinzenta clara para a linha
            // doc.setLineWidth(0.5); // Espessura da linha
            doc.line(10, currentY - 5, 200, currentY - 5); // Desenha a reta do eixo X=10 ao X=200
            currentY += 5; // Dá um respiro antes do próximo texto
        };

        // Imprimindo o título principal
        imprimirLinha("Prontuário VentDecide", 16);
        currentY += 5; 

        const keyCasoAtual = Object.keys(casoAtual);

        for (const key of keyCasoAtual) {
            if ((key !== 'id' && key !== 'createdAt' && key !== 'updatedAt' && key !== 'deletedAt' && key !== 'authorId') && (casoAtual[key] !== null && casoAtual[key] !== "" && casoAtual[key].length !== 0)) {
                
                if (casoAtual[key] instanceof Date) {
                    imprimirLinha(`${dicionarioCampos[key]}: ${casoAtual[key].toLocaleDateString('pt-BR')}`);
                } else if (key === 'pao2Fio2Ratio') {
                    imprimirLinha(`${dicionarioCampos[key]}: ${casoAtual[key].toFixed(2)}`);
                } else if (key === 'ventilationMode') {
                    imprimirLinha(`${dicionarioCampos[key]}: ${casoAtual[key].toUpperCase()}`);
                
                } else if (key === 'gender') {
                    imprimirLinha(`${dicionarioCampos[key]}: ${casoAtual[key].charAt(0).toUpperCase() + casoAtual[key].slice(1)}`);
                
                } else if (key === 'previousConditions') {
                    const elements = casoAtual[key].join(', '); 
                    imprimirLinha(`${dicionarioCampos[key]}: ${elements}`);
                
                } else if (key === 'intubationReasons') {
                    imprimirLinha(`${dicionarioCampos[key]}: ${casoAtual[key]}`);
                    
                    if (key === 'intubationReasons' && casoAtual['otherIntubationReason']) {
                        imprimirLinha(`${dicionarioCampos['otherIntubationReason']}: ${casoAtual['otherIntubationReason']}`);
                        imprimirSeparador(); // Substitui o antigo <hr>
                        imprimirLinha(`Gasometria Arterial`, true); 
                    } else {
                        imprimirSeparador(); // Substitui o antigo <hr>
                        imprimirLinha(`Gasometria Arterial`, true);
                    }
                
                } else if (key === 'sedationBlocker') {
                    const resposta = casoAtual[key] ? 'Sim' : 'Não';
                    imprimirLinha(`${dicionarioCampos[key]}: ${resposta}`);
                    imprimirSeparador(); // Substitui o antigo <hr>
                    imprimirLinha(`Motivos da Intubação`, true);
                
                } else if (key === 'hipoxemia' || key === 'anionGap') {
                    imprimirLinha(`${dicionarioCampos[key]}: ${casoAtual[key]}`);
                    
                    if (key === 'anionGap' && casoAtual['anionGapCorrected']) {
                        imprimirLinha(`${dicionarioCampos['anionGapCorrected']}: ${casoAtual['anionGapCorrected']}`);
                        imprimirSeparador(); // Substitui o antigo <hr>
                        imprimirLinha(`Parâmetros de Ventilação`, true);
                    } else if (key === 'anionGap') {
                        imprimirSeparador(); // Substitui o antigo <hr>
                        imprimirLinha(`Parâmetros de Ventilação`, true);
                    } else if (key === 'hipoxemia' && !casoAtual['anionGap']) {
                        imprimirSeparador(); // Substitui o antigo <hr>
                        imprimirLinha(`Parâmetros de Ventilação`, true);
                    }   
                     else {
                        imprimirSeparador(); // Substitui o antigo <hr>
                        imprimirLinha(`Gap Aniônico`, true);
                    }
                
                } else if (key && key !== 'otherIntubationReason' && key !== 'anionGapCorrected') {
                    imprimirLinha(`${dicionarioCampos[key]}: ${casoAtual[key]}`);
                }
            }
        }

        const blob = doc.output("blob");
        const url = doc.output("bloburl");
        setPdf(url);
        setPdfBlob(blob)
    };

    const handleVisibleDialog = () => {
        setVisible(!visible);
    };

    const handleSalvar = async () => {
        let response;

        let dadosParametrosVentilatorios;
        let errorsAux;

        if (casoAtual.ventilationMode === 'vcv') {
            dadosParametrosVentilatorios = {
                vt: casoAtual.vt,
                rr: casoAtual.rr,
                flow_vcv: casoAtual.flow_vcv,
                ti: casoAtual.ti,
                peep: casoAtual.peep,
                fio2_ventilation: casoAtual.fio2_ventilation,
                trigger: casoAtual.trigger,
                ppico: casoAtual.ppico,
                pplato: casoAtual.pplato,
            }
            setErrors(initialErrorStateVcv);
            errorsAux = initialErrorStateVcv;
        } else if (casoAtual.ventilationMode === 'pcv') {
            dadosParametrosVentilatorios = {
                pip_pcv: casoAtual.pip_pcv,
                rr: casoAtual.rr,
                ti: casoAtual.ti,
                peep: casoAtual.peep,
                fio2_ventilation: casoAtual.fio2_ventilation,
                trigger: casoAtual.trigger,
                ppico: casoAtual.ppico,
                pplato: casoAtual.pplato,
            }
            setErrors(initialErrorStatePcv);
            errorsAux = initialErrorStatePcv;
        } else {
            dadosParametrosVentilatorios = {
                ps_psv: casoAtual.ps_psv,
                rr: casoAtual.rr,
                peep: casoAtual.peep,
                fio2_ventilation: casoAtual.fio2_ventilation,
                trigger: casoAtual.trigger,
                ciclagem: casoAtual.ciclagem,
                riseTime: casoAtual.riseTime
            }
            setErrors(initialErrorStatePsv);
            errorsAux = initialErrorStatePsv;
        }

        let temErro = false;

        for (const dado in dadosParametrosVentilatorios) {
            if (!dadosParametrosVentilatorios[dado]) {
                errorsAux[dado] = true;
                temErro = true;
            }
        }

        setErrors(errorsAux)

        if (temErro) {
            setTextDialog({
                title: 'Erro',
                text: 'Tem um ou mais campos em branco, preencha todos para salvar o caso atual.',
                action: ''
            })
            handleVisibleDialog();
            return;
        }

        try {
            if (casoAtual.id) {
                response = await atualizarCaso(casoAtual.id);
            } else {
                response = await inserirCaso();
            }

            setTextDialog({
                title: 'Sucesso',
                text: 'O caso foi salvo com sucesso!',
                action: [{
                    name: 'Ok',
                    func: () => navigate('/menu', {replace: true})
                }]
            });
            handleVisibleDialog();
            limparCaso();
        } catch (error) {
            if (error.cause === "connection_error") {
                setTextDialog({
                    title: 'Sem Conexão',
                    text: 'Por favor, verifique sua conexão com a internet.',
                    action: ''
                });
                handleVisibleDialog();
            } else {
                console.log(error);
                const errorMessage = error.response?.data?.error || "Não foi possível salvar o caso. Tente novamente.";
                setTextDialog({
                    title: 'Erro ao Salvar',
                    text: errorMessage,
                    action: ''
                });
                handleVisibleDialog();
            }
        }
    };

    const handleVerify = () => {
        if (suggestedProtocol === null) {
            handleSalvar();
            return;    
        }

        let text = "";

        let suggestionsHelpertextAux = initialStateSuggestionsHelpertext;
        let errorsAux = initialErrorStateVcv;
        if (casoAtual.ventilationMode == 'pcv') {
            errorsAux = initialErrorStatePcv;
        }

        if (Number(casoAtual.vt) < Number(suggestedProtocol.vtMin) || Number(casoAtual.vt) > Number(suggestedProtocol.vtMax)) {
            suggestionsHelpertextAux.vt = `Fora do procolo sugerido (${suggestedProtocol.vtMin} a ${suggestedProtocol.vtMax} ml)`;
            errorsAux.vt = true;
            text += `O Volume Corrente (VT) está fora do protocolo sugerido pelo sistema, protocolo sugerido: ${suggestedProtocol.vtMin} a ${suggestedProtocol.vtMax} ml\n`;
        }

        if (Number(casoAtual.rr) < Number(suggestedProtocol.rrMin) || Number(casoAtual.rr) > Number(suggestedProtocol.rrMax)) {
            suggestionsHelpertextAux.rr = `Fora do procolo sugerido (${suggestedProtocol.rrMin} a ${suggestedProtocol.rrMax} ipm)`;
            errorsAux.rr = true;
            text += `A Frequência Respiratória (RR) está fora do protocolo sugerido pelo sistema, protocolo sugerido: ${suggestedProtocol.rrMin} a ${suggestedProtocol.rrMax} ipm\n`;
        }

        if (suggestedProtocol.peepMax === undefined) {
            if (Number(casoAtual.peepMin) !== Number(suggestedProtocol.peepMin)) {
                suggestionsHelpertextAux.peep = `Fora do procolo sugerido (${suggestedProtocol.peepMin} cmH₂O)`;
                errorsAux.peep = true;
                text += `A PEEP está fora do protocolo sugerido pelo sistema, protocolo sugerido: ${suggestedProtocol.peepMin} cmH₂O\n`;
            }

        } else {
            if (Number(casoAtual.peep) < Number(suggestedProtocol.peepMin) || Number(casoAtual.peep) > Number(suggestedProtocol.peepMax)) {
                suggestionsHelpertextAux.peep = `Fora do procolo sugerido (${suggestedProtocol.peepMin} a ${suggestedProtocol.peepMax} cmH₂O)`;
                errorsAux.peep = true;
                text += `A PEEP está fora do protocolo sugerido pelo sistema, protocolo sugerido: ${suggestedProtocol.peepMin} a ${suggestedProtocol.peepMax} cmH₂O\n`;
            }
        }

        if (Number(casoAtual.ti) < Number(suggestedProtocol.tiMin) || Number(casoAtual.ti) > Number(suggestedProtocol.tiMax)) {
            suggestionsHelpertextAux.ti = `Fora do procolo sugerido (${suggestedProtocol.tiMin} a ${suggestedProtocol.tiMax} segundos)`;
            errorsAux.ti = true;
            text += `O Tempo Inspiratório (Ti) está fora do protocolo sugerido pelo sistema, protocolo sugerido: ${suggestedProtocol.tiMin} a ${suggestedProtocol.tiMax} segundos\n`;
        }

        setErrors(errorsAux);
        setSuggestionsHelpertext(suggestionsHelpertextAux);

        if (text.length > 0) {
            text += "\nPor favor alterar os campos citados acima.\n"   
            text += "\n"   
        }

        if (casoAtual.ph) {
            const extraSuggestions = calculosService.getGasometrySuggestions({
                ph: casoAtual.ph,
                paco2: casoAtual.paco2,
                pao2Fio2Ratio: casoAtual.pao2Fio2Ratio
            });

            if (extraSuggestions.length > 0) {
                text += 'Sugestões Adicionais (com base na Gasometria):\n\n';
                text += extraSuggestions.join('\n');
            }
        }

        setSuggestedProtocol(null);

        setTextDialog({
            title: 'Última verificação antes de salvar',
            text: text,
            action: ''
        });
        handleVisibleDialog();
    };

    const handleCalcular = () => {
        errors.pplato = false;
        errors.peep = false;

        if ((!casoAtual.pplato || casoAtual.pplato === '') || (!casoAtual.peep || casoAtual.peep === '')) {
            errors.pplato = true;
            errors.peep = true;
            setTextDialog({
                title: 'Erro',
                text: 'Pplatô e PEEP não podem estar vazios para calcular o Driving Pressure.',
                action: ''
            })
            handleVisibleDialog();
            return;
        }
        const dp = calculosService.calculateDrivingPressure(casoAtual.pplato, casoAtual.peep);
        setDp(dp);
        atualizarDadosCaso({dp: dp});
    };

    useEffect(() => {
        const pesoPredito = calculosService.calculatePredictedWeight(casoAtual.height, casoAtual.gender);

        let suggestions = calculosService.getVentilationSuggestions(casoAtual.intubationReasons, pesoPredito);

        if (casoAtual.ventilationMode === "") {
            suggestions = calculosService.getVentilationSuggestions(casoAtual.intubationReasons, pesoPredito);
            atualizarDadosCaso({
                ventilationMode: "vcv",
            });   
        }

        const suggestionsMinMax = {
            vtMin: suggestions.vt.split(" a ")[0],
            vtMax: suggestions.vt.split(" a ")[1],
            rrMin: suggestions.rr.split(" a ")[0],
            rrMax: suggestions.rr.split(" a ")[1],
            peepMin: suggestions.peep.split(" a ")[0],
            peepMax: suggestions.peep.split(" a ")[1],
            tiMin: suggestions.ti.split(" a ")[0],
            tiMax: suggestions.ti.split(" a ")[1],
        };

        setSuggestedProtocol(suggestionsMinMax);

        let text = 'Com base nos dados fornecidos, aqui estão algumas recomendações como ponto de partida.\n\n';

        text += `• Protocolo Sugerido: VT de ${suggestions.vt} ml, RR de ${suggestions.rr} ipm, PEEP de ${suggestions.peep} cmH₂O, Ti de ${suggestions.ti} segundos.`; 

        text += '\n\nO Driving Pressure (ΔP ou DP) será calculado no final após ter digitados os valores do Pplatô e PEEP.'

        setSuggestionText(text);
    }, []);

    if (dimensions.width > dimensions.height) {
        return (
            <div style={styles.backgroundLandscape}>
                <h1 style={{color: getColourElement('text')}}>POR FAVOR USAR O CELULAR EM PÉ</h1>
            </div>
        );
    }

    if (pdf && pdfBlob) {
        const file = new File([pdfBlob], 'prontuario.pdf', {type: 'application/pdf'});
        const shareData = {
            title: "Prontuário",
            files: [file] // Shares the current page URL
        };

        const handleShare = async () => {
            try {
                await navigator.share(shareData);
            } catch (err) {
            }
        }

        const handleVoltar = () => {
            setPdf(null),
            setPdfBlob(null);
        }

        return (
            <div style={{backgroundColor: getColourElement('background'), height: '100dvh'}}>
                <pdfjs-viewer-element src={pdf}></pdfjs-viewer-element>
                <div style={{display: 'flex', justifyContent: 'center'}}>
                    <Botao style={[styles.botao, {backgroundColor: getColourElement('button'), width: '45%'}]} onClick={() => handleVoltar()}> Voltar </Botao>
                    <Botao style={[styles.botao, {backgroundColor: getColourElement('button'), width: '45%'}]} onClick={() => handleShare()}> Compartilhar PDF </Botao>
                </div>
            </div>
        );
    }

    const handleModoVentilatorio = (value) => {
        if (value === 'vcv') {
            setErrors(initialErrorStateVcv);
        } else if (value === 'pcv') {
            setErrors(initialErrorStatePcv);
        } else {
            setErrors(initialErrorStatePsv);
        }

        atualizarDadosCaso({ventilationMode: value})
    };

    return (
        <div style={styles.background}>
            <MenuOpcoes stylesBotao={styles.botaoMenu}/>
            <BotaoVoltar stylesBotao={styles.botaoVoltar} alternativo={true}/>
            <div style={styles.container}>
                <h1 style={styles.title}>Parâmetros Ventilatórios</h1>
                <div style={styles.suggestionContainer}>
                    <h1 style={styles.resultTitle}>Sugestões de Parâmetros Iniciais:</h1>
                    <p style={styles.textDados}>{suggestionText}</p>
                </div>
                <InputTexto 
                    id="select" 
                    label="Modo Ventilatório"
                    value={casoAtual.ventilationMode} 
                    onChange={event => handleModoVentilatorio(event.target.value)} 
                    select 
                    style={styles.inputSelect}
                    slotProps={{
                        select: {
                            MenuProps: {
                                sx: {
                                    '.MuiPaper-root': {
                                        backgroundColor: getColourElement('menu'), 
                                        color: getColourElement('text'),
                                    },
                                    '.MuiMenuItem-root': {
                                        '&.Mui-selected': {
                                            backgroundColor: getColourElement('button'),
                                        }
                                    }
                                }
                            }
                        }
                    }}
                >   
                    {modoVentilatorio.map((item, index) => (
                        <MenuItem disableRipple key={index} value={item.value}>{item.label}</MenuItem>
                    ))}
                </InputTexto>
                {casoAtual.ventilationMode === "vcv" && 
                    <div>
                        <InputTexto
                            label="Volume Corrente (VT)"
                            placeholder="Digite o VT"
                            error={errors.vt ? true : false} 
                            helperText={errors.vt ? suggestionsHelpertext.vt : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.vt || '')}
                            onChange={(event) => atualizarDadosCaso({ vt: event.target.value })}
                        />
                        <InputTexto
                            label="Fluxo (L/min)"
                            placeholder="Digite o Fluxo"
                            error={errors.flow_vcv ? true : false} 
                            helperText={errors.flow_vcv ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.flow_vcv || '')}
                            onChange={(event) => atualizarDadosCaso({ flow_vcv: event.target.value })}
                        />
                        <InputTexto
                            label="PEEP (cmH₂O)"
                            placeholder="Digite a PEEP"
                            error={errors.peep ? true : false} 
                            helperText={errors.peep ? suggestionsHelpertext.peep : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.peep || '')}
                            onChange={(event) => atualizarDadosCaso({ peep: event.target.value })}
                        />
                        <InputTexto
                            label="Frequência Respiratória (RR)"
                            placeholder="Digite a RR"
                            error={errors.rr ? true : false} 
                            helperText={errors.rr ? suggestionsHelpertext.rr : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.rr || '')}
                            onChange={(event) => atualizarDadosCaso({ rr: event.target.value })}
                        />
                        <InputTexto
                            label="Tempo Inspiratório (Ti)"
                            placeholder="Digite o Ti"
                            error={errors.ti ? true : false} 
                            helperText={errors.ti ? suggestionsHelpertext.ti : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.ti || '').replace(".", ",")}
                            onChange={(event) => atualizarDadosCaso({ ti: handleDecimal(event.target.value) })}
                        />
                        <InputTexto
                            label="FiO₂ (%)"
                            placeholder="Digite o FiO₂"
                            error={errors.fio2_ventilation ? true : false} 
                            helperText={errors.fio2_ventilation ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.fio2_ventilation || '')}
                            onChange={(event) => atualizarDadosCaso({ fio2_ventilation: event.target.value })}
                        />
                        <InputTexto
                            label="Trigger"
                            placeholder="Digite o Trigger"
                            error={errors.trigger ? true : false} 
                            helperText={errors.trigger ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.trigger || '')}
                            onChange={(event) => atualizarDadosCaso({ trigger: event.target.value })}
                        />
                        <InputTexto
                            label="Ppico (cmH₂O)"
                            placeholder="<35"
                            error={errors.ppico ? true : false} 
                            helperText={errors.ppico ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.ppico || '')}
                            onChange={(event) => atualizarDadosCaso({ ppico: event.target.value })}
                        />
                        <InputTexto
                            label="Pplato (cmH₂O)"
                            placeholder="≤30"
                            error={errors.pplato ? true : false} 
                            helperText={errors.pplato ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.pplato || '')}
                            onChange={(event) => atualizarDadosCaso({ pplato: event.target.value })}
                        />
                    </div>
                }
                {casoAtual.ventilationMode === "pcv" && 
                    <div> 
                        <InputTexto
                            label="Pressão Inspiratória (PIP)"
                            placeholder="Digite a PIP"
                            error={errors.pip_pcv ? true : false} 
                            helperText={errors.pip_pcv ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.pip_pcv || '')}
                            onChange={(event) => atualizarDadosCaso({ pip_pcv: event.target.value })}
                        />
                        <InputTexto
                            label="Volume Corrente (VT)"
                            placeholder="Digite o VT"
                            error={errors.vt ? true : false} 
                            helperText={errors.vt ? suggestionsHelpertext.vt : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.vt || '')}
                            onChange={(event) => atualizarDadosCaso({ vt: event.target.value })}
                        />
                        <InputTexto
                            label="PEEP (cmH₂O)"
                            placeholder="Digite a PEEP"
                            error={errors.peep ? true : false} 
                            helperText={errors.peep ? suggestionsHelpertext.peep : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.peep || '')}
                            onChange={(event) => atualizarDadosCaso({ peep: event.target.value })}
                        />
                        <InputTexto
                            label="Frequência Respiratória (RR)"
                            placeholder="Digite a RR"
                            error={errors.rr ? true : false} 
                            helperText={errors.rr ? suggestionsHelpertext.rr : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.rr || '')}
                            onChange={(event) => atualizarDadosCaso({ rr: event.target.value })}
                        />
                        <InputTexto
                            label="Tempo Inspiratório (Ti)"
                            placeholder="Digite o Ti"
                            error={errors.ti ? true : false} 
                            helperText={errors.ti ? suggestionsHelpertext.ti : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.ti || '').replace(".", ",")}
                            onChange={(event) => atualizarDadosCaso({ ti: handleDecimal(event.target.value) })}
                        />
                        <InputTexto
                            label="FiO₂ (%)"
                            placeholder="Digite o FiO₂"
                            error={errors.fio2_ventilation ? true : false} 
                            helperText={errors.fio2_ventilation ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.fio2_ventilation || '')}
                            onChange={(event) => atualizarDadosCaso({ fio2_ventilation: event.target.value })}
                        />
                        <InputTexto
                            label="Trigger"
                            placeholder="Digite o Trigger"
                            error={errors.trigger ? true : false} 
                            helperText={errors.trigger ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.trigger || '')}
                            onChange={(event) => atualizarDadosCaso({ trigger: event.target.value })}
                        />
                        <InputTexto
                            label="Ppico (cmH₂O)"
                            placeholder="<35"
                            error={errors.ppico ? true : false} 
                            helperText={errors.ppico ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.ppico || '')}
                            onChange={(event) => atualizarDadosCaso({ ppico: event.target.value })}
                        />
                        <InputTexto
                            label="Pplato (cmH₂O)"
                            placeholder="≤30"
                            error={errors.pplato ? true : false} 
                            helperText={errors.pplato ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.pplato || '')}
                            onChange={(event) => atualizarDadosCaso({ pplato: event.target.value })}
                        />
                    </div>
                }
                {casoAtual.ventilationMode === "psv" && 
                    <div> 
                        <InputTexto
                            label="Pressão de Suporte (PS)"
                            placeholder="Digite a PS"
                            error={errors.ps_psv ? true : false} 
                            helperText={errors.ps_psv ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.ps_psv || '')}
                            onChange={(event) => atualizarDadosCaso({ ps_psv: event.target.value })}
                        />
                        <InputTexto
                            label="Volume Corrente (VT)"
                            placeholder="Digite o VT"
                            error={errors.vt ? true : false} 
                            helperText={errors.vt ? suggestionsHelpertext.vt : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.vt || '')}
                            onChange={(event) => atualizarDadosCaso({ vt: event.target.value })}
                        />
                        <InputTexto
                            label="PEEP (cmH₂O)"
                            placeholder="Digite a PEEP"
                            error={errors.peep ? true : false} 
                            helperText={errors.peep ? suggestionsHelpertext.peep : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.peep || '')}
                            onChange={(event) => atualizarDadosCaso({ peep: event.target.value })}
                        />
                        <InputTexto
                            label="Frequência Respiratória (RR)"
                            placeholder="Digite a RR"
                            error={errors.rr ? true : false} 
                            helperText={errors.rr ? suggestionsHelpertext.rr : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.rr || '')}
                            onChange={(event) => atualizarDadosCaso({ rr: event.target.value })}
                        />
                        <InputTexto
                            label="Trigger"
                            placeholder="Digite o Trigger"
                            error={errors.trigger ? true : false} 
                            helperText={errors.trigger ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.trigger || '')}
                            onChange={(event) => atualizarDadosCaso({ trigger: event.target.value })}
                        />
                        <InputTexto
                            label="Rise Time"
                            placeholder="Digite o Rise Time"
                            error={errors.riseTime ? true : false} 
                            helperText={errors.riseTime ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.riseTime || '').replace(".", ",")}
                            onChange={(event) => atualizarDadosCaso({ riseTime: handleDecimal(event.target.value) })}
                        />
                        <InputTexto
                            label="Ciclagem (%)"
                            placeholder="Digite a Ciclagem"
                            error={errors.ciclagem ? true : false} 
                            helperText={errors.ciclagem ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.ciclagem || '')}
                            onChange={(event) => atualizarDadosCaso({ ciclagem: event.target.value })}
                        />
                        <InputTexto
                            label="FiO₂ (%)"
                            placeholder="Digite o FiO₂"
                            error={errors.fio2_ventilation ? true : false} 
                            helperText={errors.fio2_ventilation ? "Campo obrigatório" : ''}
                            style={styles.inputTexto}
                            value={String(casoAtual.fio2_ventilation || '')}
                            onChange={(event) => atualizarDadosCaso({ fio2_ventilation: event.target.value })}
                        />
                    </div>
                }
            </div>
            { (casoAtual.ventilationMode === 'vcv' || casoAtual.ventilationMode === 'pcv') &&
                <div style={styles.containerBotao}>
                    <Botao style={[styles.botao, {backgroundColor: getColourElement('button'), marginTop: 20}]} onClick={() => handleCalcular()}> Calcular </Botao>
                </div>
            }
            { casoAtual.ventilationMode === 'psv' && 
                <>
                    <div style={styles.containerBotao}>
                        <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleSalvar()}> Salvar </Botao>
                    </div>
                    <div style={styles.containerBotao}>
                        <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handlePDF()}> Gerar PDF </Botao>
                    </div>
                </>
            }
            {dp && casoAtual.ventilationMode !== 'psv' &&
            <>
                <div style={styles.resultsContainer}>
                    <h1 style={styles.resultTitle}>Driving Presure (DP): {dp}</h1>
                    {dp <= 14 && <p style={styles.textDados}>Dentro do alvo preferencial.</p>}
                    {dp > 14 && dp <= 16 && <p style={styles.textDados}>Merece atenção e reavaliação.</p>}
                    {dp > 16 && <p style={styles.textDados}>Bastante elevada, especialmente se associada a Pplatô alta ou VT alto.</p>}
                    {dp > 14 && <p style={styles.textDados}>DP está alta acima de 15 cmH₂O, indica maior risco de lesão pulmonar induzida pelo ventilador.</p>}
                    {dp > 14 && <p style={styles.textDados}>• Reduza o Volume Corrente (VC) ofertado para abaixa a pressão de platô e reduzir o estresse alveolar. Pode-se tolerar hipercapnia permissiva se necessário.</p>}
                    {dp > 14 && <p style={styles.textDados}>• Reavalie a PEEP e ajuste-a para um nível ideal. Aumentar a PEEP só ajuda se melhorar o recrutamento e a complacência, se causar hiperdistensão, vai piorar a DP.</p>}
                </div>
                <div style={styles.containerBotao}>
                    <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleVerify()}> Salvar </Botao>
                </div>
                <div style={styles.containerBotao}>
                    <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handlePDF()}> Gerar PDF </Botao>
                </div>
            </>
            }
            <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={textDialog.title} DialogTexto={textDialog.text} DialogAction={textDialog.action}/>
        </div>
    );
}