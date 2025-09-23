import React, { useContext, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, BackHandler } from 'react-native'; 
import { useFocusEffect } from '@react-navigation/native'; 
import BotaoVoltar from '../components/botaoVoltar';
import Botao from '../components/botao';
import InputTexto from '../components/inputTexto'
import InputData from '../components/inputData'
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../contexts/AuthContext';
import { CasoContext } from '../contexts/CasoContext';

export function CasoEstudoScreen({ navigation }) {
    const { count } = useContext(AuthContext);
    const { limparCaso, casoAtual } = useContext(CasoContext);

    const [passo, setPasso] = useState(1);
    const TOTAL_PASSOS = 4;

    const proximoPasso = () => setPasso(p => Math.min(p + 1, TOTAL_PASSOS));
    const passoAnterior = () => setPasso(p => Math.max(p - 1, 1));

    const handleVoltarPress = () => {
        limparCaso();
        navigation.goBack();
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

    useFocusEffect(
        useCallback(() => {
            const subscription = BackHandler.addEventListener('hardwareBackPress', handleBack);
            return () => subscription.remove();
        }, [passo])
    );

    const renderizarPasso = () => {
        switch (passo) {
            case 1:
                return <Text>Passo 1</Text>;
            case 2:
                return <Text>Passo 2</Text>;
            case 3:
                return <Text>Passo 3</Text>;
            case 4:
                return <Text>Passo 4</Text>;
            default:
                return null;
        }
    };

    return (
        <SafeAreaView style={styles.background}>
            <BotaoVoltar onPress={handleBack} style={styles.botaoVoltar}/>
            <ScrollView 
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                {renderizarPasso()}
                <Botao style={styles.botao} textoBotao="Entrar" corBotao="#767676" onPress={proximoPasso}/>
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
    botaoTop: {
        width: '60%',
        borderRadius: 8,
        top: "-10%",
    },
    botao: {
        width: '50%',
        borderRadius: 8,
        marginBottom: 31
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