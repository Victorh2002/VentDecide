import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RadioButton, Checkbox, IconButton } from 'react-native-paper';
import InputTexto from '../inputTexto'
import InputData from '../inputData'
import { CasoContext } from '../../contexts/CasoContext';
import { calculosService } from '../../utils/calculosService';
import EditNameDialog from '../editNameDialog';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

const CONDICOES_PREVIAS = [
    { key: 'DPOC', label: 'DPOC' },
    { key: 'Asma Grave', label: 'Asma Grave' },
    { key: 'ICC', label: 'Insuficiência Cardíaca Congestiva (ICC)' },
    { key: 'Diabetes Mellitus', label: 'Diabetes Mellitus' },
    { key: 'DRC', label: 'Doença Renal Crônica (DRC)' },
    { key: 'Imunossupressão', label: 'Imunossupressão' },
    { key: 'HAS', label: 'Hipertensão Arterial Sistêmica (HAS)' },
];

export function FormIndentificacao(){
    const { casoAtual, atualizarDadosCaso } = useContext(CasoContext);

    const [showOutroInput, setShowOutroInput] = useState(false);
    const [auxOutro, setAuxOutro] = useState('');
    const [isDialogVisible, setIsDialogVisible] = useState(false);
    const [dataAux, setDataAux] = useState(
        casoAtual.birthDate instanceof Date ? casoAtual.birthDate.toLocaleDateString('pt-BR') : ''
    );
    const [dataAuxOld, setDataAuxOld] = useState('');

    dayjs.extend(customParseFormat);

    const handleCheckboxChange = (conditionKey) => {
        const currentConditions = casoAtual.previousConditions || [];
        const newConditions = [...currentConditions];

        if (newConditions.includes(conditionKey)) {
            const index = newConditions.indexOf(conditionKey);
            newConditions.splice(index, 1);
        } else {
            newConditions.push(conditionKey);
        }

        atualizarDadosCaso({ previousConditions: newConditions });
    };

    const handleOutroCheckboxPress = () => {
        const isCurrentlyVisible = showOutroInput;
        setShowOutroInput(!isCurrentlyVisible);

        if (isCurrentlyVisible) {
            setAuxOutro(casoAtual.otherConditions);
            atualizarDadosCaso({ otherConditions: '' });
        } else if (!isCurrentlyVisible) {
            atualizarDadosCaso({ otherConditions: auxOutro });
            setAuxOutro('');
        }
    };

    const handleSaveName = (novoNome) => {
        if (novoNome.trim() !== '') {
            atualizarDadosCaso({ caseName: novoNome.trim() });
        }
    };

    const handleData = (data) => {
        setDataAuxOld(dataAux);
        setDataAux(data);
    };
    
    useEffect(() => {
        if (dataAux.length === 10) {
            let data = dataAux.split("/");
            const ano = data[2];
            const mes = data[1];
            const dia = data[0];
            data = ano + "-" + mes + "-" + dia;
            if (dayjs(data, 'YYYY-MM-DD', true).isValid() === true) {
                atualizarDadosCaso({ birthDate: dayjs(data, 'YYYY-MM-DD', true).toDate() });
            }
        } else if (dataAux.length > 10) {
            setDataAux(dataAux.slice(0, dataAux.length-1))
        } else if ((dataAux.length === 2 || dataAux.length === 5) && dataAuxOld.length < dataAux.length) {
            setDataAux(dataAux + '/');
        }
    }, [dataAux]);

    useEffect(() => {
        if (casoAtual.otherConditions) {
            setShowOutroInput(true);
        }
    }, [showOutroInput]);

    const idade = calculosService.calculateAge(casoAtual.birthDate);
    const pesoPredito = calculosService.calculatePredictedWeight(casoAtual.height, casoAtual.gender);
    const imc = calculosService.calculateIMC(pesoPredito, casoAtual.height);

    return (
        <View style={styles.formContainer}>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>{casoAtual.caseName || 'Novo Caso'}</Text>
                <IconButton
                    icon="pencil-outline"
                    size={30}
                    onPress={() => setIsDialogVisible(true)}
                />
            </View>
            <Text style={styles.text}>Identificação do Caso</Text>
            <InputTexto
                label="Código do Prontuário"
                placeholder="Digite o Código"
                style={styles.input}
                value={casoAtual.patientIdentifier}
                onChangeText={(value) => atualizarDadosCaso({ patientIdentifier: value })}
            />
            <View style={styles.containerRadioButton}>
                <Text style={styles.textDados}>Sexo</Text>
                <RadioButton.Group
                    onValueChange={(value) => atualizarDadosCaso({ gender: value })}
                    value={casoAtual.gender}
                >
                    <View style={styles.radioButtonRow}>
                        <RadioButton.Item color='#4169E1' label="Masculino" value="masculino" position="leading" />
                        <RadioButton.Item color='#4169E1' label="Feminino" value="feminino" position="leading" />
                    </View>
                </RadioButton.Group>
            </View>
            <InputTexto
                label="Data de Nascimento"
                placeholder="DD/MM/AAAA"
                style={styles.inputData}
                value={dataAux}
                maxLength={10}
                onChangeText={(value) => handleData(value)}
                keyboardType="numeric"
            />
            <View style={styles.containerDados}>
                <Text style={styles.textDados}>Idade</Text>
                {idade !== null ? <Text style={styles.textDados}>{idade} Anos</Text> : <Text style={styles.textDadosPlacholder}>Aguardando dados...</Text>}
            </View>
            <InputTexto
                label="Altura (em cm)"
                placeholder="Digite a Altura"
                style={styles.input}
                value={String(casoAtual.height || '')}
                onChangeText={(value) => atualizarDadosCaso({ height: value })}
                keyboardType="numeric"
            />
            <InputTexto
                label="Diagnóstico Principal"
                placeholder="Digite o Diagnóstico"
                style={styles.input}
                value={casoAtual.principalDiagnosis}
                onChangeText={(value) => atualizarDadosCaso({ principalDiagnosis: value })}
            />
            <View style={styles.containerDados}>
                <Text style={styles.textDados}>Peso Predito</Text>
                {pesoPredito !== null ? <Text style={styles.textDados}>{pesoPredito.toFixed(2)} Kg</Text> : <Text style={styles.textDadosPlacholder}>Aguardando dados...</Text>}
            </View>
            <View style={styles.containerDados}>
                <Text style={styles.textDados}>IMC</Text>
                {imc !== null ? <Text style={styles.textDados}>{imc.toFixed(2)}</Text> : <Text style={styles.textDadosPlacholder}>Aguardando dados...</Text>}
            </View>
            <Text style={styles.textDados}>Condições Prévias Relevantes</Text>
            {CONDICOES_PREVIAS.map((item) => (
                <Checkbox.Item
                    key={item.key}
                    label={item.label}
                    color='#4169E1'

                    status={
                        casoAtual.previousConditions.includes(item.key)
                            ? 'checked'
                            : 'unchecked'
                    }

                    onPress={() => handleCheckboxChange(item.key)}
                />
            ))}

            <Checkbox.Item
                label="Outro:"
                status={showOutroInput ? 'checked' : 'unchecked'}
                onPress={handleOutroCheckboxPress}
                color='#4169E1'
            />
            {showOutroInput && (
                <InputTexto
                    style={styles.inputOutro}
                    placeholder="Descreva as Condições"
                    value={casoAtual.otherConditions}
                    onChangeText={(text) => atualizarDadosCaso({ otherConditions: text })}
                    mode="outlined"
                    multiline
                />
            )}

            <Checkbox.Item
                label="Uso de sedação e bloqueador neuromuscular"
                status={casoAtual.sedationBlocker ? 'checked' : 'unchecked'}
                onPress={() => {
                    atualizarDadosCaso({ sedationBlocker: !casoAtual.sedationBlocker });
                }}
                color='#4169E1'
            />

            <EditNameDialog
                visible={isDialogVisible}
                onDismiss={() => setIsDialogVisible(false)}
                onSave={handleSaveName}
                initialValue={casoAtual.caseName}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        marginRight: 40
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        flex: 1,
    },
    radioButtonRow: {
        flexDirection: 'row',
        alignItems: 'center', 
        justifyContent: 'flex-start',
        marginHorizontal: -23,  
    },
    containerRadioButton: {
        marginBottom: 24,
    },
    containerDados: {
        marginBottom: 25,
    },
    radioButtonLabel: {
        fontSize: 16,
        marginRight: 20
    },
    background: {
        flex: 1,
        backgroundColor: 'white',
    },
    formContainer: {
        paddingTop: 50,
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
        width: '50%',
        borderRadius: 8,
        marginBottom: 31
    },
    textDados: {
        fontSize: 16,
        marginBottom: 8, 
    },
    textDadosPlacholder: {
        fontSize: 16,
        color: "#767676"
    },
    input: {
        marginBottom: 25,
        width: "80%",
        backgroundColor: "#D9D9D9",
        color: "#1E1E1E",
    },
    inputOutro: {
        marginLeft: 16,
        marginRight: 16,
        marginBottom: 10,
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