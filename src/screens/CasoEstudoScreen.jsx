import { useState, useContext, useCallback, useRef, useEffect } from 'react';
import { View, StyleSheet, ScrollView, BackHandler, Alert, Dimensions } from 'react-native'; 
import { generatePDF } from 'react-native-html-to-pdf';
import Pdf from 'react-native-pdf';
import Share from 'react-native-share';
import { useFocusEffect } from '@react-navigation/native';
import BotaoIcon from '../components/botaoIcon'; 
import Botao from '../components/botao';
import MenuOpcoes from '../components/menuOpcoes';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../contexts/AuthContext';
import { CasoContext } from '../contexts/CasoContext';
import { ThemeContext } from '../contexts/ThemeContext';
import { validateStep, validateStepFinal } from '../utils/validationService';

import { FormIndentificacao } from '../components/forms/FormIndentificacao';
import { FormMotivosIntubacao } from '../components/forms/FormMotivosIntubação';
import { FormGasometria } from '../components/forms/FormGasometria';
import { FormAnionGap } from '../components/forms/FormAnionGap';
import { FormParametrosVentilador } from '../components/forms/FormParametrosVentilador';

export const CasoEstudoScreen = ({ navigation }) => {
    const windowDimensions = Dimensions.get('window');
    const screenDimensions = Dimensions.get('screen');

    const { logout } = useContext(AuthContext);
    const { limparCaso, atualizarCaso, inserirCaso, casoAtual, pdfPath, setPdfPath} = useContext(CasoContext);
    const { getColourElement } = useContext(ThemeContext);

    const [historicoPassos, setHistoricoPassos] = useState([1]);
    const [showProximoBotao, setShowProximoBotao] = useState(true);
    const passo = historicoPassos[historicoPassos.length - 1];

    const TOTAL_PASSOS = 5;
    const scrollViewRef = useRef(null);

    const [visible, setVisible] = useState(false);
    const [dimensions, setDimensions] = useState({
        window: windowDimensions,
        screen: screenDimensions,
    });

    const alertaGasometria = () => {
        Alert.alert(
            "Gasometria",
            "O paciente possui gasometria anterior?",
            [
                {
                    text: "Sim",
                    onPress: () => setHistoricoPassos(hist => [...hist, 3])
                },
                {
                    text: "Não",
                    onPress: () => setHistoricoPassos(hist => [...hist, 5])
                }
            ]
        );
    }

    const alertaAnionGap = () => {
        Alert.alert(
            "Gap Aniônico",
            "O resultado da relaçao acido-base foi de Acidose Metabólica, então é necessario informar as informações a seguir para calcular o Gap Ânionico",
            [
                {
                    text: "Ok",
                    onPress: () => setHistoricoPassos(hist => [...hist, 4])
                },
            ]
        );
    }

    const proximoPasso = () => {
        const validationResult = validateStep(passo, casoAtual);
        if (!validationResult.isValid) {
            return Alert.alert("Campos Incompletos", validationResult.message);
        }

        if (passo === 2) {
            alertaGasometria();
        } else if (passo === 3 && casoAtual.acidBaseStatus === "Acidose Metabólica") {
            alertaAnionGap();
        } else if (passo === 3 && casoAtual.acidBaseStatus !== "Acidose Metabólica") {
            const proximo = Math.min(passo + 2, TOTAL_PASSOS);
            if (proximo !== passo) {
                setHistoricoPassos(hist => [...hist, proximo]);
            }
        } else {
            const proximo = Math.min(passo + 1, TOTAL_PASSOS);
            if (proximo !== passo) {
                setHistoricoPassos(hist => [...hist, proximo]);
            }
        }
    };

    const passoAnterior = () => {
        if (historicoPassos.length > 1) {
            setHistoricoPassos(hist => hist.slice(0, -1));
        }
    };

    const handleBack = () => {
        if (pdfPath) {
            setPdfPath(null);
            return true;
        }
        if (passo > 1) {
            passoAnterior();
            return true;
        } else {
            Alert.alert(
                "Sair",
                "Dejesa ir para o menu principal? Mudanças não salvas serão perdidas",
                [
                    {
                        text: "Sim",
                        onPress: () => {
                            limparCaso();
                            navigation.goBack();
                        }
                    },
                    {
                        text: "Não",
                    }
                ]
            );
            return true;
        }
    };

    const handleSalvar = async () => {
        const validationResult = validateStepFinal(casoAtual);
        if (!validationResult.isValid) {
            return Alert.alert("Campos Incompletos", validationResult.message);
        }

        let response;

        try {
            if (casoAtual.id) {
                response = await atualizarCaso(casoAtual.id);
            } else {
                response = await inserirCaso();
            }

            Alert.alert("Sucesso", "O caso foi salvo com sucesso!");
            limparCaso();
            navigation.goBack();
        } catch (error) {
            if (error.cause === "connection_error") {
                Alert.alert("Sem Conexão", "Por favor, verifique sua conexão com a internet.");
            } else {
                console.log(error);
                const errorMessage = error.response?.data?.error || "Não foi possível salvar o caso. Tente novamente.";
                Alert.alert("Erro ao Salvar", errorMessage);
            }
        }
    }

    const handleShowMenu = () => {
        setVisible(!visible);
    };

    const handleExportarPDF = async () => {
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
            ppico: "Ppico (cmH₂O)",
            pplato: "Pplato (cmH₂O)",
            pao2Fio2Ratio: "Relação PaO₂/FiO₂",
            acidBaseStatus: "Interpretação Ácido-Base",
            albumin: "Albumina",
            na: "Sódio (Na⁺)",
            cl: "Cloro (Cl⁻)",
            anionGap: "Gap Aniônico",
            anionGapCorrected: "Gap Aniônico Corrigido",
            ventilationMode: "Modo Ventilatório",
            vt_vcv: "Volume Corrente (VT)",
            flow_vcv: "Fluxo (VCV)",
            ti_vcv: "Tempo Inspiratório (Ti)",
            pip_pcv: "Pressão Inspiratória",
            ti_pcv: "Tempo Inspiratório (Ti)",
            ps_psv: "Pressão de Suporte",
            peep_psv: "PEEP (cmH₂O)",
            rr: "Frequência Respiratória (RR)",
            peep: "PEEP (cmH₂O)",
            fio2_ventilation: "FiO₂ do Ventilador (%)",
            trigger: "Disparo (Trigger)"
        };
        
        let html = `<h2>Identificação</h2>`;

        let index = 0;

        const keyCasoAtual = Object.keys(casoAtual);

        const indexAlbumin = keyCasoAtual.indexOf("albumin");
        if (indexAlbumin !== -1) {
            keyCasoAtual.splice(indexAlbumin, 1); 
        }
        keyCasoAtual.splice(23, 0, "albumin");

        for (const key of keyCasoAtual) {
            if ((key !== 'id' && key !== 'createdAt' && key !== 'updatedAt' && key !== 'deletedAt' && key !== 'authorId') && (casoAtual[key] !== null && casoAtual[key] !== "" && casoAtual[key].length !== 0)) {
                if (casoAtual[key] instanceof Date) {
                    html += `<p>${dicionarioCampos[key]}: ${casoAtual[key].toLocaleDateString('pt-BR')}</p>`
                } else if (key === 'ventilationMode') {
                    html += `<p>${dicionarioCampos[key]}: ${casoAtual[key].toUpperCase()}</p>`
                } else if (key === 'gender') { 
                    html += `<p>${dicionarioCampos[key]}: ${casoAtual[key].charAt(0).toUpperCase() + casoAtual[key].slice(1)}</p>`
                } else if (key === 'intubationReasons' || key === 'previousConditions') {
                    let elements = "";

                    for (const element of casoAtual[key]) {
                        if (elements === "") {
                            elements = element;
                        } else {
                            elements += `, ${element}`;
                        }
                    }

                    html += `<p>${dicionarioCampos[key]}: ${elements}</p>`
                    if (key === 'intubationReasons' && (casoAtual['otherIntubationReason'] !== null && casoAtual['otherIntubationReason'] !== "" && casoAtual['otherIntubationReason'].length !== 0)) {
                        html += `<p>${dicionarioCampos['otherIntubationReason']}: ${casoAtual['otherIntubationReason']}</p>`;
                        html += `<hr>`;
                        html += `<h2>Gasometria Arterial</h2>`;
                    } else if (key !== 'previousConditions') {
                        html += `<hr>`;
                        html += `<h2>Gasometria Arterial</h2>`;
                    }
                } else if (key === 'sedationBlocker') {
                    {casoAtual[key] ? html += `<p>${dicionarioCampos[key]}: Sim</p>`: html += `<p>${dicionarioCampos[key]}: Não</p>`}
                    html += `<hr>`;
                    html += `<h2>Motivos da Intubação</h2>`;
                } else if (key === 'acidBaseStatus' || key === 'anionGap') {
                    html += `<p>${dicionarioCampos[key]}: ${casoAtual[key]}</p>`;
                    if (key === 'anionGap' && (casoAtual['anionGapCorrected'] !== null && casoAtual['anionGapCorrected'] !== "" && casoAtual['anionGapCorrected'].length !== 0)) {
                        html += `<p>${dicionarioCampos[key]}: ${casoAtual[key]}</p>`;
                        html += `<hr>`;
                        html += `<h2>Parâmetros de Ventilação</h2>`;
                    } else if (key === 'anionGap') {
                        html += `<hr>`;
                        html += `<h2>Parâmetros de Ventilação</h2>`;
                    } else {
                        html += `<hr>`;
                        html += `<h2>Gap Aniônico</h2>`;
                    }
                } else if (key && key !== 'otherIntubationReason' && key !== 'anionGapCorrected') {
                    html += `<p>${dicionarioCampos[key]}: ${casoAtual[key]}</p>`
                }   
            }

            index++;
        }

        let options = {
            html: ` <html>
                        <head>
                            <style>
                                p {
                                    font-size: 20px;
                                }
                                h1 {
                                    font-size: 30px;
                                }
                                hr {
                                    border: none;
                                    border-top: 1px solid #000000;
                                }
                                .logoContainer {
                                    display: flex;
                                    flex-direction: row;
                                    align-items: center;
                                    gap: 20px;
                                }
                                .logoTitle {
                                    font-size: 40px;
                                }
                            </style>
                        </head>
                        <body>
                            <div class='logoContainer'>
                                <img src="https://electric-amoeba-light.ngrok-free.app/logoventdecide.png" width='100' height='100'>
                                <h1 class='logoTitle'>VentDecide</h1>
                            </div>
                            <h1>Prontuário:</h1>
                            ${html}
                        </body>
                    </html>`,
            fileName: 'prontuario',
        };

        let results = await generatePDF(options);
        const source = {uri:`file://${results.filePath}`};
        setPdfPath(source);
    }

    const handleCompartilharPDF = async () => {
        if (!pdfPath || !pdfPath.uri) {
            return Alert.alert("Erro", "Nenhum arquivo PDF encontrado para compartilhar.");
        }

        let options = {
            title: 'Compartilhar Caso Clínico',
            message: 'Segue o relatório de ventilação mecânica do VentDecide.',
            url: pdfPath.uri,
            type: 'application/pdf',
            failOnCancel: false
        };
        try {
            const shareResponse = await Share.open(options);
        } catch (error) {
            console.log(error);
        }
    }

    useFocusEffect(
        useCallback(() => {
            const subscription = BackHandler.addEventListener('hardwareBackPress', handleBack);
            return () => subscription.remove();
        }, [passo])
    );

    useEffect(() => {
        if (scrollViewRef.current) {
            scrollViewRef.current.scrollTo({ y: 0, animated: true });
        }

        if (passo !== 3 && passo !== 4) {
            setShowProximoBotao(true);
        } else {
            setShowProximoBotao(false);
        }
    }, [passo]);

    const renderizarPasso = () => {
        switch (passo) {
            case 1:
                return <FormIndentificacao/>;
            case 2:
                return <FormMotivosIntubacao/>;
            case 3:
                return <FormGasometria setShowProximoBotao={() => setShowProximoBotao(true)} scrollToEnd={() => scrollViewRef.current.scrollToEnd({ animated: true })}/>;
            case 4:
                return <FormAnionGap setShowProximoBotao={() => setShowProximoBotao(true)} scrollToEnd={() => scrollViewRef.current.scrollToEnd({ animated: true })}/>
            case 5:
                return <FormParametrosVentilador/>
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: getColourElement('background') }]}>
            <BotaoIcon icon="arrow-left" onPress={handleBack} style={styles.botaoVoltar}/>
            <BotaoIcon icon="menu" onPress={handleShowMenu} style={styles.botaoLogout}/>
            {pdfPath ? 
                <View style={[styles.containerPdfVisualizador, { backgroundColor: getColourElement('background')}]}>
                    <Pdf
                        source={pdfPath}
                        style={styles.pdf}
                        onError={(error) => {
                            console.log("Erro no leitor de PDF:", error);
                        }}
                    />
                    {/* Botão de compartilhar fixado na parte inferior */}
                    <View style={[styles.containerBotaoFixo, { backgroundColor: getColourElement('background')}]}>
                        <Botao 
                            style={styles.botaoCompartilhar} 
                            textoBotao="Compartilhar"
                            corTexto={"#FFFFFF"} 
                            corBotao={getColourElement('button')} 
                            onPress={handleCompartilharPDF}
                        />
                    </View>
                </View>  
            : 
                <>
                    <ScrollView
                        ref={scrollViewRef} 
                        contentContainerStyle={styles.container}
                        keyboardShouldPersistTaps="handled"
                    >
                        {renderizarPasso()}
                        {showProximoBotao && passo < TOTAL_PASSOS && (
                            <Botao style={styles.botao} textoBotao="Próximo" corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={proximoPasso}/>
                        )}

                        {passo === TOTAL_PASSOS && (
                            <>
                                <Botao style={styles.botao} textoBotao="Salvar Caso" corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={handleSalvar}/>
                                {/* <Botao style={styles.botao} textoBotao="Exportar PDF" corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={handleExportarPDF}/> */}
                            </>
                        )}
                    </ScrollView>
                </>   
            }
            <MenuOpcoes
                visible={visible}
                onDismiss={handleShowMenu}
                anchor={{ x: dimensions.window.width - 20, y: 90 }}
                contentStyle={{ backgroundColor: getColourElement('menu') }} 
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    background: {
        flex: 1,
    },
    formContainer: {
        marginTop: 50, 
        paddingHorizontal: '5%',
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 10,
    },
    text: {
        fontSize: 20,
        marginBottom: 30,
    },
    botao: {
        width: '90%',
        borderRadius: 8,
        margin: "auto",
        marginTop: 10
    },
    botaoVoltar: {
        position: "absolute",
        top: 30,
        left: 15,
        width: 50,
        height: 50,
        borderRadius: 50,
        zIndex: 1
    },
    botaoLogout: {
        position: "absolute",
        top: 30, 
        right: 15,
        width: 50,
        height: 50,
        borderRadius: 50,
        zIndex: 1
    },
    input: {
        marginBottom: 25,
        width: "80%",
    },
    inputData: {
        marginBottom: 25,
        width: "80%",
    },
    botaoCompartilhar: {
        width: '90%',
        borderRadius: 8,
        alignSelf: "center",
    },
    containerPdfVisualizador: {
        flex: 1,
        paddingTop: 90, 
    },
    pdf: {
        flex: 1,
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
        backgroundColor: '#F0F4F8',
    },
    containerBotaoFixo: {
        paddingVertical: 15,
        justifyContent: 'center',
    }
});