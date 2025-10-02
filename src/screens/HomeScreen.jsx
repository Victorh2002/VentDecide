import React, { useContext, useState } from 'react';
import { StyleSheet, View, Image, Alert } from 'react-native';
import Botao from "../components/botao";
import InputTexto from '../components/inputTexto'
import InputSenha from '../components/inputSenha';
import { AuthContext } from '../contexts/AuthContext';
import { authService } from '../services/authService';
import EmailForgotPassword from '../components/emailForgotPassoword';

export function HomeScreen({navigation}) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isDialogVisible, setIsDialogVisible] = useState(false);

    const { login } = useContext(AuthContext); 

    const handleEntrarCadastro = () => {
        navigation.navigate("Cadastro")
    };

    const handleLogin = async () => {
        try {
            await login(email.trim(), password);
        } catch (error) {
            Alert.alert("Erro", "Credenciais inválidas. Tente novamente.");
        }
    }; 

    const handleForgotPassword = async (email) => {
        if (email === '') {
            return Alert.alert("Erro", "Email vazio. Tente novamente.");
        }

        try {
            await authService.forgotPassword(email);
            return Alert.alert("Email Enviado", `Email enviado para ${email} com o link para realizar a alterção da senha!`);
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Não foi possível enviar o link de restauração da senha. Tente novamente.";
            Alert.alert("Erro ao enviar o link de restauração de senha", errorMessage);
        }
    };

    return (
        <View style={styles.container}>
            <Image style={styles.imagem} source={require('../assets/logoventdecide.png')}></Image>
            <InputTexto label="Email" placeholder="Digite o Email" style={styles.input} value={email} onChangeText={setEmail}/>
            <InputSenha label="Senha" placeholder="Digite a Senha" style={styles.inputSenha} value={password} onChangeText={setPassword}/>
            <Botao style={styles.botao} textoBotao="Entrar" corBotao="#767676" onPress={handleLogin}/>
            <Botao style={styles.botao} textoBotao="Cadastro" corBotao="#14AE5C" onPress={handleEntrarCadastro}/>
            <Botao style={styles.botao} textoBotao="Esqueci a Senha" corBotao="#FFFFFF" corTexto="#1E1E1E" onPress={() => setIsDialogVisible(true)}/>
            <EmailForgotPassword
                visible={isDialogVisible}
                onDismiss={() => setIsDialogVisible(false)}
                onSave={handleForgotPassword}
                initialValue={email}
            />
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
        width: 200,
        height: 200,
        marginTop: "10%",
        marginBottom: 20,
    }
});
