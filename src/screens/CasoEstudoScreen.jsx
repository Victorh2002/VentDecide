import React, { useState, useContext, useCallback, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, BackHandler, Alert } from 'react-native'; 
import { useFocusEffect } from '@react-navigation/native'; 
import BotaoVoltar from '../components/botaoVoltar';
import BotaoLogout from '../components/botaoLogout';
import Botao from '../components/botao';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../contexts/AuthContext';
import { CasoContext } from '../contexts/CasoContext';

import { FormIndentificacao } from '../components/forms/FormIndentificacao';
import { FormMotivosIntubacao } from '../components/forms/FormMotivosIntubação';
import { FormGasometria } from '../components/forms/FormGasometria';
import { FormParametrosVentilador } from '../components/forms/FormParametrosVentilador';

export function CasoEstudoScreen({ navigation }) {
    const { count } = useContext(AuthContext);
    const { limparCaso, atualizarCaso, inserirCaso, casoAtual } = useContext(CasoContext);

    const [historicoPassos, setHistoricoPassos] = useState([1]);
    const [showProximoBotao, setShowProximoBotao] = useState(true);
    const passo = historicoPassos[historicoPassos.length - 1];

    const TOTAL_PASSOS = 4;
    const scrollViewRef = useRef(null);

    const alerta = () => {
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
                    onPress: () => setHistoricoPassos(hist => [...hist, 4])
                }
            ]
        );
    }

    const proximoPasso = () => {
        if (passo === 2) {
            alerta();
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
        logout();
    };

    const handleBack = () => {
        if (passo > 1) {
            passoAnterior();
            return true;
        } else {
            limparCaso();
            navigation.goBack();
            return false;
        }
    };

    const handleSalvar = async  () => {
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

        if (passo !== 3) {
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
                return <FormGasometria onCalculoCompleto={() => setShowProximoBotao(true)}/>;
            case 4:
                return <FormParametrosVentilador/>
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={styles.background}>
            <BotaoVoltar onPress={handleBack} style={styles.botaoVoltar}/>
            <BotaoLogout onPress={handleLogout} style={styles.botaoLogout}/>
            <ScrollView
                ref={scrollViewRef} 
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                {renderizarPasso()}
                {showProximoBotao && passo < TOTAL_PASSOS && (
                    <Botao style={styles.botao} textoBotao="Próximo" corBotao="#14AE5C" onPress={proximoPasso}/>
                )}

                {passo === TOTAL_PASSOS && (
                    <Botao style={styles.botao} textoBotao="Salvar Caso" corBotao="#14AE5C" onPress={handleSalvar}/>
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
        backgroundColor: 'white',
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
        top: 20,
        left: 15,
        width: 50,
        height: 50,
        borderRadius: 50,
        zIndex: 1
    },
    botaoLogout: {
        position: "absolute",
        top: 20, 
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