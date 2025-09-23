import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import BotaoVoltar from '../components/botaoVoltar';
import Botao from '../components/botao';
import InputTexto from '../components/inputTexto'
import InputData from '../components/inputData'
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../contexts/AuthContext';
import { CasoContext } from '../contexts/CasoContext';

export function CasoEstudoScreen({ navigation }) {
    const { count } = useContext(AuthContext);
    const { casoAtual, limparCaso } = useContext(CasoContext);

    const handleVoltarPress = () => {
        limparCaso();
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.background}>
            <BotaoVoltar onPress={handleVoltarPress} style={styles.botaoVoltar}/>
            <ScrollView 
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.formContainer}>
                    <Text style={styles.title}>Caso de Estudo 1</Text>
                    <Text style={styles.text}>Dados Demográficos</Text>
                    <InputData style={styles.inputData}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                </View>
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