import React, { useContext, useState, useCallback } from 'react'; // 1. Importe o useCallback
import { CommonActions, useFocusEffect } from '@react-navigation/native'; // 2. Importe o useFocusEffect
import { StyleSheet, View, Image, Alert } from 'react-native';
import Botao from "../components/botao";
import InputTexto from '../components/inputTexto'
import InputSenha from '../components/inputSenha';
import { AuthContext } from '../contexts/AuthContext';

export function HomeScreen({navigation}) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext); 

    const handleEntrarCadastro  = () => {
        navigation.navigate("Cadastro")
    };

    const handleLogin = async () => {
        try {
            await login(email, password);
        } catch (error) {
            Alert.alert("Erro", "Credenciais inválidas. Tente novamente.");
        }
    }; 

    return (
        <View style={styles.container}>
            <Image style={styles.imagem} source={require('../assets/logoventdecide.png')}></Image>
            <InputTexto label="Email" placeholder="Digite o Email" style={styles.input} value={email} onChangeText={setEmail}/>
            <InputSenha label="Senha" placeholder="Digite a Senha" style={styles.inputSenha} value={password} onChangeText={setPassword}/>
            <Botao style={styles.botao} textoBotao="Entrar" corBotao="#767676" onPress={handleLogin}/>
            <Botao style={styles.botao} textoBotao="Cadastro" corBotao="#14AE5C" onPress={handleEntrarCadastro}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
    },
    botao: {
        width: '50%',
        borderRadius: 8,
        marginBottom: 31
    },
    input: {
        marginBottom: 24,
        width: "70%",
        backgroundColor: "#D9D9D9",
        color: "#1E1E1E",
    },
    inputSenha: {
        marginBottom: 31,
        width: "70%",
        backgroundColor: "#D9D9D9",
        color: "#1E1E1E",
    },
    imagem: {
        width: 250,
        height: 250,
        marginTop: "10%",
        marginBottom: 20,
    }
});
