import React, { useState, useContext, useCallback, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, BackHandler, Alert } from 'react-native'; 
import { useFocusEffect } from '@react-navigation/native';
import BotaoIcon from '../components/botaoIcon'; 
import Botao from '../components/botao';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../contexts/AuthContext';
import { CasoContext } from '../contexts/CasoContext';
import { validateStep, validateStepFinal } from '../utils/validationService';

import { FormIndentificacao } from '../components/forms/FormIndentificacao';
import { FormMotivosIntubacao } from '../components/forms/FormMotivosIntubação';
import { FormGasometria } from '../components/forms/FormGasometria';
import { FormAnionGap } from '../components/forms/FormAnionGap';
import { FormParametrosVentilador } from '../components/forms/FormParametrosVentilador';

export function CasoEstudoScreen({ navigation }) {
    const { logout } = useContext(AuthContext);
    const { limparCaso, atualizarCaso, inserirCaso, casoAtual } = useContext(CasoContext);

    const [historicoPassos, setHistoricoPassos] = useState([1]);
    const [showProximoBotao, setShowProximoBotao] = useState(true);
    const passo = historicoPassos[historicoPassos.length - 1];

    const TOTAL_PASSOS = 5;
    const scrollViewRef = useRef(null);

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

    const handleLogout = () => {
        Alert.alert(
            "Deslogar",
            "Dejesa deslogar do VentDecide?",
            [
                {
                    text: "Sim",
                    onPress: () => logout()
                },
                {
                    text: "Não",
                }
            ]
        );
    };

    const handleBack = () => {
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

        try {
            if (casoAtual.id) {
                await atualizarCaso(casoAtual.id);
            } else {
                await inserirCaso();
            }
            Alert.alert("Sucesso", "O caso foi salvo com sucesso!");
            limparCaso();
            navigation.goBack();
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Não foi possível salvar o caso. Tente novamente.";
            Alert.alert("Erro ao Salvar", errorMessage);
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
        <SafeAreaView style={styles.background}>
            <BotaoIcon icon="arrow-left" onPress={handleBack} style={styles.botaoVoltar}/>
            <BotaoIcon icon="logout-variant" onPress={handleLogout} style={styles.botaoLogout}/>
            <ScrollView
                ref={scrollViewRef} 
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                {renderizarPasso()}
                {showProximoBotao && passo < TOTAL_PASSOS && (
                    <Botao style={styles.botao} textoBotao="Próximo" corBotao="#4169E1" onPress={proximoPasso}/>
                )}

                {passo === TOTAL_PASSOS && (
                    <Botao style={styles.botao} textoBotao="Salvar Caso" corBotao="#4169E1" onPress={handleSalvar}/>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    background: {
        flex: 1,
        backgroundColor: '#F0F4F8'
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
        backgroundColor: "#D9D9D9",
        color: "#1E1E1E",
    },
    inputData: {
        marginBottom: 25,
        width: "80%",
        backgroundColor: "#D9D9D9",
        color: "#1E1E1E",
    }
});