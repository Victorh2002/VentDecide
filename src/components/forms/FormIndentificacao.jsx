import { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RadioButton, Checkbox, IconButton } from 'react-native-paper';
import InputTexto from '../inputTexto';
import { CasoContext } from '../../contexts/CasoContext';
import { ThemeContext } from '../../contexts/ThemeContext';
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
    const { getColourElement } = useContext(ThemeContext);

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
        if (dataAux.length === 8 && dataAux.length > dataAuxOld.length) {
            const ano = dataAux.slice(4, 8);
            const mes = dataAux.slice(2, 4);
            const dia = dataAux.slice(0, 2);
            const data = ano + "-" + mes + "-" + dia;
            setDataAux(dia + "/" + mes + "/" + ano);
            if (dayjs(data, 'YYYY-MM-DD', true).isValid() === true) {
                atualizarDadosCaso({ birthDate: dayjs(data, 'YYYY-MM-DD', true).toDate() });
            }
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
                <Text style={[styles.title, { color: getColourElement('text') }]}>{casoAtual.caseName || 'Novo Caso'}</Text>
                <IconButton
                    icon="pencil-outline"
                    iconColor={getColourElement('text')}
                    size={30}
                    onPress={() => setIsDialogVisible(true)}
                />
            </View>
            <Text style={[styles.text, { color: getColourElement('text') }]}>Identificação do Caso</Text>
            <InputTexto
                label="Código do Prontuário"
                placeholder="Digite o Código"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={casoAtual.patientIdentifier}
                onChangeText={(value) => atualizarDadosCaso({ patientIdentifier: value })}
            />
            <View style={styles.containerRadioButton}>
                <Text style={[styles.textDados, { color: getColourElement('text') }]}>Sexo</Text>
                <RadioButton.Group
                    onValueChange={(value) => atualizarDadosCaso({ gender: value })}
                    value={casoAtual.gender}
                >
                    <View style={styles.radioButtonRow}>
                        <RadioButton.Item color={getColourElement('button')} label="Masculino" labelStyle={{color: getColourElement('text')}} value="masculino" position="leading" />
                        <RadioButton.Item color={getColourElement('button')} label="Feminino" labelStyle={{color: getColourElement('text')}} value="feminino" position="leading" />
                    </View>
                </RadioButton.Group>
            </View>
            <InputTexto
                label="Data de Nascimento"
                placeholder="DD/MM/AAAA"
                style={[styles.inputData, { backgroundColor: getColourElement('input') }]}
                value={dataAux}
                maxLength={10}
                onChangeText={(value) => handleData(value)}
                keyboardType="numeric"
            />
            <View style={styles.containerDados}>
                <Text style={[styles.textDados, { color: getColourElement('text') }]}>Idade</Text>
                {idade !== null ? <Text style={[styles.textDados, { color: getColourElement('text') }]}>{idade} Anos</Text> : <Text style={[styles.textDadosPlacholder, { color: getColourElement('placeholder') }]}>Aguardando dados...</Text>}
            </View>
            <InputTexto
                label="Altura (em cm)"
                placeholder="Digite a Altura"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.height || '')}
                onChangeText={(value) => atualizarDadosCaso({ height: value })}
                keyboardType="numeric"
            />
            <InputTexto
                label="Diagnóstico Principal"
                placeholder="Digite o Diagnóstico"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={casoAtual.principalDiagnosis}
                onChangeText={(value) => atualizarDadosCaso({ principalDiagnosis: value })}
            />
            <View style={styles.containerDados}>
                <Text style={[styles.textDados, { color: getColourElement('text') }]}>Peso Predito</Text>
                {pesoPredito !== null ? <Text style={[styles.textDados, { color: getColourElement('text') }]}>{pesoPredito.toFixed(2)} Kg</Text> : <Text style={styles.textDadosPlacholder}>Aguardando dados...</Text>}
            </View>
            <View style={styles.containerDados}>
                <Text style={[styles.textDados, { color: getColourElement('text') }]}>IMC</Text>
                {imc !== null ? <Text style={[styles.textDados, { color: getColourElement('text') }]}>{imc.toFixed(2)}</Text> : <Text style={styles.textDadosPlacholder}>Aguardando dados...</Text>}
            </View>
            <Text style={[styles.textDados, { color: getColourElement('text') }]}>Condições Prévias Relevantes</Text>
            {CONDICOES_PREVIAS.map((item) => (
                <Checkbox.Item
                    key={item.key}
                    label={item.label}
                    labelStyle={{color: getColourElement('text')}}
                    color={getColourElement('button')}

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
                labelStyle={{color: getColourElement('text')}}
                status={showOutroInput ? 'checked' : 'unchecked'}
                onPress={handleOutroCheckboxPress}
                color={getColourElement('button')}
            />
            {showOutroInput && (
                <InputTexto
                    style={[styles.inputOutro, { backgroundColor: getColourElement('input') }]}
                    placeholder="Descreva as Condições"
                    value={casoAtual.otherConditions}
                    onChangeText={(text) => atualizarDadosCaso({ otherConditions: text })}
                    mode="outlined"
                    multiline
                />
            )}

            <Checkbox.Item
                label="Uso de sedação e bloqueador neuromuscular"
                labelStyle={{color: getColourElement('text')}}
                status={casoAtual.sedationBlocker ? 'checked' : 'unchecked'}
                onPress={() => {
                    atualizarDadosCaso({ sedationBlocker: !casoAtual.sedationBlocker });
                }}
                color={getColourElement('button')}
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
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        marginRight: 40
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
    },
    inputOutro: {
        marginLeft: 16,
        marginRight: 16,
        marginBottom: 10,
    },
    inputData: {
        marginBottom: 25,
        width: "80%",
    }
});