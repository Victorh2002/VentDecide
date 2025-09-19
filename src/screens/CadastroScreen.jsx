import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import BotaoVoltar from '../components/botaoVoltar';
import Botao from '../components/botao';
import InputTexto from '../components/inputTexto'
import InputData from '../components/inputData'
import { SafeAreaView } from 'react-native-safe-area-context';
import DropdownComponent from '../components/dropdown';

const listaDeCargos = [
        { label: 'Médico', value: 'medico' },
        { label: 'Fisioterapeuta', value: 'fisioterapeuta' },
        { label: 'Enfermagem', value: 'enfermagem' },
        { label: 'Outro', value: 'outro' },
    ];

export function CadastroScreen({ navigation }) {
    const handleVoltarPress = () => {
        navigation.goBack();
    };

    const [cargo, setCargo] = useState(null);


    const handleteste = () => {
        console.log(cargo);
    };

    const listaDeCargos = [
        { label: 'Médico', value: 'medico' },
        { label: 'Fisioterapeuta', value: 'fisioterapeuta' },
        { label: 'Enfermagem', value: 'enfermagem' },
        { label: 'Outro', value: 'outro' },
    ];

    return (
        <SafeAreaView style={styles.background}>
            <BotaoVoltar onPress={handleteste} style={styles.botaoVoltar}/>
            <ScrollView 
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.formContainer}>
                    <Text style={styles.title}>Cadastro</Text>
                    <Text style={styles.text}>Dados Demográficos</Text>
                    <InputData style={styles.inputData}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <InputTexto label="Altura" placeholder="Digite a Altura (em cm)" style={styles.input}/>
                    <DropdownComponent
                        data={listaDeCargos}
                        label="Função/Cargo"
                        value={cargo}
                        onChange={setCargo} // Passa a função 'setCargo' diretamente
                    />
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