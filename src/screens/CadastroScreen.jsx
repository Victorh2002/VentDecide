import { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import BotaoIcon from '../components/botaoIcon';
import Botao from '../components/botao';
import InputTexto from '../components/inputTexto';
import InputSenha from '../components/inputSenha';
import { SafeAreaView } from 'react-native-safe-area-context';
import DropdownComponent from '../components/dropdown';
import { authService } from '../services/authService'
import { ThemeContext } from '../contexts/ThemeContext';

export const CadastroScreen = ({ navigation }) => {
    const { getColourElement } = useContext(ThemeContext);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState(null);
    const [professionalId, setProfessionalId] = useState('');
    const [institution, setInstitution] = useState('');
    const [gender, setGender] = useState(null);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleVoltarPress = () => {
        Alert.alert(
            "Sair",
            "Dejesa retornar para o login? Mudanças não salvas serão perdidas",
            [
                {
                    text: "Sim",
                    onPress: () => navigation.goBack()
                },
                {
                    text: "Não",
                }
            ]
        );
    };

    const handleCadastro = async () => {
        if (password !== confirmPassword) {
            Alert.alert("Erro", "As senhas não coincidem.");
            return;
        }

        const dadosCadastro = {
            name: name.trim(),
            email: email.trim(),
            role,
            professionalId: professionalId.trim(),
            institution: institution.trim(),
            gender,
            password,
        };

        if (!dadosCadastro.name || !dadosCadastro.email || !dadosCadastro.role || !dadosCadastro.professionalId || !dadosCadastro.institution || !dadosCadastro.gender || !dadosCadastro.password) {
            Alert.alert("Erro", "Tem um ou mais campos em branco, preencha todos para fazer o cadastro");
            return;
        }

        try {
            await authService.cadastrar(dadosCadastro);
            Alert.alert("Sucesso!", "Cadastro realizado com sucesso. Agora você pode fazer o login.");
            navigation.goBack();
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Não foi possível realizar o cadastro. Tente novamente.";
            Alert.alert("Erro no Cadastro", errorMessage);
        }
    };

    const listaDeCargos = [
        { label: 'Médico', value: 'medico' },
        { label: 'Fisioterapeuta', value: 'fisioterapeuta' },
        { label: 'Enfermagem', value: 'enfermagem' },
        { label: 'Outro', value: 'outro' },
    ];

    const listaDeGeneros = [
        { label: 'Masculino', value: 'masculino' },
        { label: 'Feminino', value: 'feminino' },
        { label: 'Prefiro não informar', value: 'nao-informado' },
        { label: 'Outro', value: 'outro' },
    ];

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: getColourElement('background') }]}>
            <BotaoIcon icon="arrow-left" onPress={handleVoltarPress} style={styles.botaoVoltar}/>
            <ScrollView 
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.formContainer}>
                    <Text style={[styles.title, {color: getColourElement('text')}]}>Cadastro</Text>
                    <InputTexto label="Nome" placeholder="Digite o Nome Completo" style={[styles.input, {backgroundColor: getColourElement('input')}]} value={name} onChangeText={setName}/>
                    <InputTexto label="Email" placeholder="Digite o Email" style={[styles.input, {backgroundColor: getColourElement('input')}]} value={email} onChangeText={setEmail}/>
                    <DropdownComponent
                        data={listaDeCargos}
                        label="Função/Cargo"
                        value={role}
                        onChange={setRole} // Passa a função 'setCargo' diretamente
                    />
                    <InputTexto label="Registro Professional" placeholder="Digite o Código" style={[styles.input, {backgroundColor: getColourElement('input')}]} value={professionalId} onChangeText={setProfessionalId}/>
                    <InputTexto label="Instituição" placeholder="Digite o Nome da Instituição" style={[styles.input, {backgroundColor: getColourElement('input')}]} value={institution} onChangeText={setInstitution}/>
                    <DropdownComponent
                        data={listaDeGeneros}
                        label="Gênero"
                        value={gender}
                        onChange={setGender} // Passa a função 'setCargo' diretamente
                    />
                    <InputSenha label="Senha" placeholder="Digite a Senha" style={[styles.input, {backgroundColor: getColourElement('input')}]} value={password} onChangeText={setPassword}/>
                    <InputSenha label="Confirmar Senha" placeholder="Digite novamente a Senha" style={[styles.input, {backgroundColor: getColourElement('input')}]} value={confirmPassword} onChangeText={setConfirmPassword}/>
                    <View style={styles.containerBotao}>
                        <Botao style={styles.botao} textoBotao="Cadastrar-se" corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={handleCadastro}/>
                    </View>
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
        width: '100%',
        borderRadius: 8,
    },
    containerBotao: {
        justifyContent: 'center',
        alignItems: 'center',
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
    input: {
        marginBottom: 25,
        width: "80%",
    },
});