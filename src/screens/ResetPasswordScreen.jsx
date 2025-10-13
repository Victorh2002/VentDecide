import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import InputSenha from '../components/inputSenha';
import Botao from '../components/botao';
import { authService } from '../services/authService'
import { useNavigation, StackActions } from '@react-navigation/native';

export function ResetPasswordScreen({ route }) {
    const { token } = route.params;

    const navigation = useNavigation(); 

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleResetPassoword = async () => {
        if (password === '' || confirmPassword === '') {
            Alert.alert("Erro", "As senhas não podem ser vazias!");
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert("Erro", "As senhas não coincidem!");
            return;
        }

        const dadosResetPassword = {
            password,
            token
        };

        try {
            await authService.resetPassword(dadosResetPassword);
            Alert.alert(
                "Sucesso!", 
                "Senha alterada com sucesso. Agora você pode fazer o login.",
                [
                    {
                        text: "OK",
                        onPress: () => navigation.reset({
                            index: 0,
                            routes: [{ name: 'Home' }],
                        })
                    }
                ]
            );
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Não foi possível alterar a senha. Tente novamente.";
            Alert.alert("Erro ao alterar a senha", errorMessage);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Redefinir Senha</Text>
            <InputSenha label="Senha" placeholder="Digite a Senha" style={styles.input} value={password} onChangeText={setPassword}/>
            <InputSenha label="Confirmar Senha" placeholder="Digite novamente a Senha" style={styles.input} value={confirmPassword} onChangeText={setConfirmPassword}/>
            <Botao style={styles.botao} textoBotao="Alterar Senha" corBotao="#4169E1" onPress={handleResetPassoword}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: 20,
        backgroundColor: '#F0F4F8'
    },
    title: { 
        fontSize: 24, 
        fontWeight: 'bold', 
        marginBottom: 20 
    },
    input: {
        marginBottom: 25,
        width: "80%",
        backgroundColor: "#D9D9D9",
        color: "#1E1E1E",
    },
    botao: {
        width: '80%',
        borderRadius: 8,
    },
});