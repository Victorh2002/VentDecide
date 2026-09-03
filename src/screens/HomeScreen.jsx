import { useContext, useState } from 'react';
import { StyleSheet, View, Image, Alert } from 'react-native';
import Botao from "../components/botao";
import InputTexto from '../components/inputTexto'
import InputSenha from '../components/inputSenha';
import { AuthContext } from '../contexts/AuthContext';
import { ThemeContext } from '../contexts/ThemeContext';
import { authService } from '../services/authService';

import EmailForgotPassword from '../components/emailForgotPassoword';

export const HomeScreen = ({navigation}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isDialogVisible, setIsDialogVisible] = useState(false);

    const { login } = useContext(AuthContext); 
    const { getColourElement } = useContext(ThemeContext);

    const handleEntrarCadastro = () => {
        navigation.navigate("Cadastro");
    };

    const handleLogin = async () => {
        try {
            await login(email.trim(), password);
        } catch (error) {
            console.log(error);
            Alert.alert("Erro", "Credenciais inválidas. Tente novamente.");
        }
    }; 

    const handleForgotPassword = async (email) => {
        if (email === '') {
            return Alert.alert("Erro", "Email vazio. Tente novamente.");
        }

        try {
            await authService.forgotPassword(email);
            return Alert.alert("Email Enviado", `Email enviado para ${email} com o link para realizar a alteração da senha!`);
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Não foi possível enviar o link de restauração da senha. Tente novamente.";
            Alert.alert("Erro ao enviar o link de restauração de senha", errorMessage);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: getColourElement('background') }]}>
            <Image style={styles.imagem} source={require('../assets/logoventdecide.png')}></Image>
            <InputTexto label="Email" placeholder="Digite o Email" style={[styles.input, { backgroundColor: getColourElement('input') }]} value={email} onChangeText={setEmail}/>
            <InputSenha label="Senha" placeholder="Digite a Senha" style={[styles.inputSenha, { backgroundColor: getColourElement('input') }]} value={password} onChangeText={setPassword}/>
            <View style={styles.containerButton}>
                <Botao style={styles.botaoMetade} textoBotao="Entrar" corTexto={"#FFFFFF"} corBotao={getColourElement('cadastroButton')} onPress={handleLogin} />
                <Botao style={styles.botaoMetade} textoBotao="Cadastro" corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={handleEntrarCadastro} />
            </View>
            <Botao style={styles.botaoLargo} textoBotao="Esqueci a Senha" corBotao={getColourElement('background')} corTexto={getColourElement('esqueciSenhaButton')} labelStyle={styles.labelBotaoTransparente} onPress={() => setIsDialogVisible(true)} />
            <Botao style={styles.botaoLargo} textoBotao="Sobre o App" corBotao={getColourElement('background')} corTexto={getColourElement('button')} labelStyle={styles.labelBotaoTransparente} onPress={() => navigation.navigate("Sobre")} />
            <EmailForgotPassword
                visible={isDialogVisible}
                onDismiss={() => setIsDialogVisible(false)}
                onSave={handleForgotPassword}
                initialValue={email}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
    input: {
        marginBottom: 24,
        width: "70%",
    },
    inputSenha: {
        marginBottom: 31,
        width: "70%",
    },
    imagem: {
        width: 200,
        height: 200,
        marginTop: "10%",
        marginBottom: 20,
    },
    containerButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        marginBottom: 24,
    },
    botaoMetade: {
        width: '48%',
        borderRadius: 8,
    },
    botaoLargo: {
        width: 'fit_content',
        marginBottom: 20
    },
    labelBotaoTransparente: {
        textDecorationLine: "underline"
    }
});
