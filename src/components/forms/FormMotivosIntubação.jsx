import { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Checkbox, IconButton } from 'react-native-paper';
import InputTexto from '../inputTexto'
import { CasoContext } from '../../contexts/CasoContext';
import { ThemeContext } from '../../contexts/ThemeContext';

const MOTIVOS_INTUBACAO = [
    { key: 'Insuficiência respiratória hipoxêmica', label: 'Insuficiência respiratória hipoxêmica' },
    { key: 'Insuficiência respiratória hipercápnica', label: 'Insuficiência respiratória hipercápnica' },
    { key: 'Rebaixamento de consciência', label: 'Rebaixamento de consciência' },
    { key: 'Parada cardiorrespiratória', label: 'Parada cardiorrespiratória' },
    { key: 'Pós-operatório', label: 'Pós-operatório' },
    { key: 'Trauma', label: 'Trauma' },
];

const INFO_MOTIVOS = {
    'Insuficiência respiratória hipoxêmica': 
        '• SARA (Síndrome do Desconforto Respiratório Agudo)\n' +
        '• Pneumonia grave\n' +
        '• Edema Agudo de Pulmão',

    'Insuficiência respiratória hipercápnica': 
        '• DPOC\n' +
        '• Asma grave\n' +
        '• Fraqueza neuromuscular',

    'Rebaixamento de consciência': 
        '• Traumatismo cranioencefálico (TCE)\n' +
        '• Acidente vascular cerebral (AVC)',

    'Parada cardiorrespiratória': 
        '• Pós-PCR',

    'Pós-operatório': 
        '• Cirurgia de grande porte',

    'Trauma': 
        '• Trauma torácico\n' +
        '• Choque hemorrágico',
};

export function FormMotivosIntubacao(){
    const { casoAtual, atualizarDadosCaso } = useContext(CasoContext);
    const { getColourElement } = useContext(ThemeContext);

    const [showOutroInput, setShowOutroInput] = useState(false);
    const [auxOutro, setAuxOutro] = useState('');

    const handleCheckboxChange = (reasonKey) => {
        const currentReasons  = casoAtual.intubationReasons  || [];
        const newReasons = [...currentReasons ];

        if (newReasons.includes(reasonKey)) {
            const index = newReasons.indexOf(reasonKey);
            newReasons.splice(index, 1);
        } else {
            newReasons.push(reasonKey);
        }

        atualizarDadosCaso({ intubationReasons: newReasons });
    };

    const handleOutroCheckboxPress = () => {
        const isCurrentlyVisible = showOutroInput;
        setShowOutroInput(!isCurrentlyVisible);

        if (isCurrentlyVisible) {
            setAuxOutro(casoAtual.otherIntubationReason);
            atualizarDadosCaso({ otherIntubationReason: '' });
        } else if (!isCurrentlyVisible) {
            atualizarDadosCaso({ otherIntubationReason: auxOutro });
            setAuxOutro('');
        }
    };

    const showInfo = (motivoKey) => {
        const infoText = INFO_MOTIVOS[motivoKey] || 'Nenhuma informação adicional disponível.';
        Alert.alert(
            motivoKey, 
            infoText,  
            [{ text: 'OK' }]
        );
    };

    useEffect(() => {
        if (casoAtual.otherIntubationReason) {
            setShowOutroInput(true);
        } 
    }, [showOutroInput]);


    return (
        <View style={styles.formContainer}>
            <Text style={[styles.title, { color: getColourElement('text') }]}>Identificação do Caso</Text>
            {MOTIVOS_INTUBACAO.map((item) => (
                <TouchableOpacity
                    key={item.key}
                    style={styles.rowContainer}
                    onPress={() => handleCheckboxChange(item.key)}
                    activeOpacity={1}
                >
                    <Checkbox.Item
                        status={
                            casoAtual.intubationReasons.includes(item.key)
                                ? 'checked'
                                : 'unchecked'
                        }
                        onPress={() => handleCheckboxChange(item.key)}
                        color='#4169E1'
                    />
                    <Text style={[styles.label, { color: getColourElement('text') }]}>{item.label}</Text>
                    <IconButton
                        icon="information-outline"
                        iconColor={getColourElement('text')}
                        size={30}
                        onPress={() => showInfo(item.key)}
                    />
                </TouchableOpacity>
            ))}

            <TouchableOpacity
                style={styles.rowContainer}
                onPress={handleOutroCheckboxPress}
                activeOpacity={1}
            >
                <Checkbox.Item
                    status={showOutroInput ? 'checked' : 'unchecked'}
                    onPress={handleOutroCheckboxPress}
                    color='#4169E1'
                />
                <Text style={[styles.label, { color: getColourElement('text') }]}>Outro:</Text>
            </TouchableOpacity>

            {showOutroInput && (
                <InputTexto
                    style={[styles.inputOutro, { backgroundColor: getColourElement('input') }]}
                    placeholder="Descreva o Motivo"
                    value={casoAtual.otherIntubationReason}
                    onChangeText={(text) => atualizarDadosCaso({ otherIntubationReason: text })}
                    mode="outlined"
                    multiline
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    formContainer: {
        paddingTop: 50,
        paddingHorizontal: '5%',
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center', 
        width: '100%',
        marginBottom: 8,
    },
    label: {
        flex: 1, 
        fontSize: 16,
        marginLeft: 12, 
    },
    inputOutro: {
        marginLeft: 16,
        marginRight: 16,
        marginBottom: 10,
        backgroundColor: "#D9D9D9",
    },
});