import React, { useContext, useState, useEffect } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import Botao from "../components/botao";
import InputTexto from '../components/inputTexto'
import { AuthContext } from '../contexts/AuthContext';

export function HomeScreen({navigation}) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleEntrarPress  = () => {
        navigation.navigate('Menu');
    };

    const handleLogin = async () => {
        await login(email, password);
        handleEntrarPress();
    };

    useEffect(() => {
        if (token != null) {
            navigation.navigate('Menu');
        }
    }, []);

    const { login, token } = useContext(AuthContext);

    return (
        <View style={styles.container}>
            <Image style={styles.imagem} source={require('../assets/logoventdecide.png')}></Image>
            <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input} value={email} onChangeText={setEmail}/>
            <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.inputSenha} value={password} onChangeText={setPassword}/>
            <Botao style={styles.botao} textoBotao="Entrar" corBotao="#767676" onPress={handleLogin}/>
            <Botao style={styles.botao} textoBotao="Cadastro" corBotao="#14AE5C"/>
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
