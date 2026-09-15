import { useState, useContext } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import InputSenha from '../components/inputSenha';
import Botao from '../components/botao';
import { authService } from '../services/authService'
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from '../contexts/ThemeContext';

export const ResetPasswordScreen = ({ route }) => {
    const { token } = route.params;

    const navigation = useNavigation(); 

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const { getColourElement } = useContext(ThemeContext);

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
        <View style={[styles.container, { backgroundColor: getColourElement('background') }]}>
            <Text style={[styles.title, { color: getColourElement('text') }]}>Redefinir Senha</Text>
            <InputSenha label="Senha" placeholder="Digite a Senha" style={[styles.input, { backgroundColor: getColourElement('input') }]} value={password} onChangeText={setPassword}/>
            <InputSenha label="Confirmar Senha" placeholder="Digite novamente a Senha" style={[styles.input, { backgroundColor: getColourElement('input') }]} value={confirmPassword} onChangeText={setConfirmPassword}/>
            <Botao style={styles.botao} textoBotao="Alterar Senha" corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={handleResetPassoword}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: 20,
    },
    title: { 
        fontSize: 24, 
        fontWeight: 'bold', 
        marginBottom: 20 
    },
    input: {
        marginBottom: 25,
        width: "80%",
    },
    botao: {
        width: '80%',
        borderRadius: 8,
    },
});