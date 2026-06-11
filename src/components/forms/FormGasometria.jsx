import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import InputTexto from '../inputTexto'
import Botao from '../botao';
import { CasoContext } from '../../contexts/CasoContext';
import { calculosService } from '../../utils/calculosService';
import { validateStep } from '../../utils/validationService';

export function FormGasometria({setShowProximoBotao, scrollToEnd}){
    const { casoAtual, atualizarDadosCaso, handleDecimal } = useContext(CasoContext);

    const [resultados, setResultados] = useState({
        pao2Fio2: casoAtual.pao2Fio2Ratio,
        acidBaseStatus: casoAtual.acidBaseStatus,
    });

    const handleCalcular = () => {
        const { ph, paco2, hco3, pao2, fio2_gasometry} = casoAtual;

        const validationResult = validateStep(3, casoAtual);
        if (!validationResult.isValid) {
            return Alert.alert("Campos Incompletos", validationResult.message);
        }

        const pao2Fio2Result = calculosService.calculatePao2Fio2(pao2, fio2_gasometry);
        const acidBaseStatusResult = calculosService.interpretAcidBase(ph, paco2, hco3);
        
        setResultados({
            pao2Fio2: pao2Fio2Result,
            acidBaseStatus: acidBaseStatusResult,
        });

        atualizarDadosCaso({
            pao2Fio2Ratio: pao2Fio2Result,
            acidBaseStatus: acidBaseStatusResult,
        });
        
        if (setShowProximoBotao && scrollToEnd) {
            setShowProximoBotao();
            scrollToEnd();
        }
    };

    useEffect(() => {
        if (casoAtual.pao2Fio2Ratio && casoAtual.acidBaseStatus && setShowProximoBotao) {
            setShowProximoBotao();
        }
    }, [casoAtual.pao2Fio2Ratio, casoAtual.acidBaseStatus, setShowProximoBotao]);

    return (
        <View style={styles.formContainer}>
            <Text style={styles.title}>Dados da Gasometria</Text>
            <InputTexto
                label="pH"
                placeholder="7.35 - 7.45"
                style={styles.input}
                value={String(casoAtual.ph || '').replace(".", ",")}
                onChangeText={(value) => atualizarDadosCaso({ ph: handleDecimal(value) })}
            />
            <InputTexto
                label="PaCO₂ (mmHg)"
                placeholder="35 - 45"
                style={styles.input}
                value={String(casoAtual.paco2 || '')}
                onChangeText={(value) => atualizarDadosCaso({ paco2: value })}
            />
            <InputTexto
                label="PaO₂ (mmHg)"
                placeholder="80 - 100"
                style={styles.input}
                value={String(casoAtual.pao2 || '')}
                onChangeText={(value) => atualizarDadosCaso({ pao2: value })}
            />
            <InputTexto
                label="HCO₃⁻ (mEq/L)"
                placeholder="22 - 26"
                style={styles.input}
                value={String(casoAtual.hco3 || '')}
                onChangeText={(value) => atualizarDadosCaso({ hco3: value })}
            />
            <InputTexto
                label="Excesso de Base (BE) (mEq/L)"
                placeholder="-2 - +2"
                style={styles.input}
                value={String(casoAtual.be || '')}
                onChangeText={(value) => atualizarDadosCaso({ be: value })}
            />
            <InputTexto
                label="SaO₂ (%)"
                placeholder="95 - 100"
                style={styles.input}
                value={String(casoAtual.sao2 || '')}
                onChangeText={(value) => atualizarDadosCaso({ sao2: value })}
            />
            <InputTexto
                label="FiO₂ (%)"
                placeholder="21 - 100"
                style={styles.input}
                value={String(casoAtual.fio2_gasometry || '')}
                onChangeText={(value) => atualizarDadosCaso({ fio2_gasometry: value })}
            />

            <Botao style={styles.botao} textoBotao="Calcular" corBotao="#4169E1" onPress={handleCalcular}/>

            {resultados.pao2Fio2 !== null && resultados.acidBaseStatus !== '' && 
                <View style={styles.resultsContainer}>
                    <Text style={styles.resultTitle}>Resultados:</Text>
                    <Text style={styles.textDados}>Relação PaO₂/FiO₂: {resultados.pao2Fio2 ? resultados.pao2Fio2.toFixed(2) : 'N/A'}</Text>
                    <Text style={styles.textDados}>Interpretação Ácido-Base: {resultados.acidBaseStatus || 'N/A'}</Text>
                </View>
            }
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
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
        width: '100%',
        borderRadius: 8,
        margin: "auto",
        marginTop: 10,
        marginBottom: 24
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
    },
    resultsContainer: { 
        marginTop: 20, 
        padding: 15, 
        backgroundColor: '#FFFFFF', 
        borderRadius: 8 ,
        marginBottom: 31,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    resultTitle: { 
        fontWeight: 'bold',
        fontSize: 18, 
        marginBottom: 5 
    }
});