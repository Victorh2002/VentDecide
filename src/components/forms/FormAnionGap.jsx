import React, { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import InputTexto from '../inputTexto'
import Botao from '../botao';
import { CasoContext } from '../../contexts/CasoContext';
import { calculosService } from '../../utils/calculosService';
import { validateStep } from '../../utils/validationService';

export function FormAnionGap({setShowProximoBotao, scrollToEnd}){
    const { casoAtual, atualizarDadosCaso, handleDecimal } = useContext(CasoContext);

    const [resultados, setResultados] = useState({
        anionGap: casoAtual.anionGap,
        anionGapCorrected: casoAtual.anionGapCorrected
    });

    const handleCalcular = () => {
        const { hco3, na, cl, albumin } = casoAtual;

        const validationResult = validateStep(4, casoAtual);
        if (!validationResult.isValid) {
            return Alert.alert("Campos Incompletos", validationResult.message);
        }

        const anionGapResult = calculosService.calculateAnionGap(na, cl, hco3);
        let anionGapCorrectedResult = null;
        if(albumin < 3.5){
            anionGapCorrectedResult = calculosService.calculateAnionGapCorrected(anionGapResult, albumin);
        }
        
        setResultados({
            anionGap: anionGapResult,
            anionGapCorrected: anionGapCorrectedResult
        });

        atualizarDadosCaso({
            anionGap: anionGapResult,
            anionGapCorrected: anionGapCorrectedResult
        });
        
        if (setShowProximoBotao && scrollToEnd) {
            setShowProximoBotao();
            scrollToEnd();
        }
    };

    useEffect(() => {
        if ((casoAtual.anionGap || casoAtual.anionGapCorrected) && setShowProximoBotao) {
            setShowProximoBotao();
        }
    }, [casoAtual.anionGap, casoAtual.anionGapCorrected, setShowProximoBotao]);

    return (
        <View style={styles.formContainer}>
            <Text style={styles.title}>Gap Aniônico</Text>
            <Text style={styles.text}>
                Como o resultado da Relação Ácido-Base foi de Acidose Metabólica informe as informações abaixo.
            </Text>
            
            <View>
                <InputTexto
                    label="Sódio (Na⁺) (mEq/L)"
                    placeholder="135 - 145"
                    style={styles.input}
                    value={String(casoAtual.na || '')}
                    onChangeText={(value) => atualizarDadosCaso({ na: value })}
                />
                <InputTexto
                    label="Cloro (Cl⁻) (mEq/L)"
                    placeholder="95 - 105"
                    style={styles.input}
                    value={String(casoAtual.cl || '')}
                    onChangeText={(value) => atualizarDadosCaso({ cl: value })}
                />
                <InputTexto
                    label="Albumina (g/dL)"
                    placeholder="3.5 - 5.5"
                    style={styles.input}
                    value={String(casoAtual.albumin || '').replace(".", ",")}
                    onChangeText={(value) => atualizarDadosCaso({ albumin: handleDecimal(value) })}
                />
            </View>

            <Botao style={styles.botao} textoBotao="Calcular" corBotao="#4169E1" onPress={handleCalcular}/>

            {resultados.anionGap !== null && resultados.anionGapCorrected === null && 
                <View style={styles.resultsContainer}>
                    <Text style={styles.resultTitle}>Resultados:</Text>
                    <Text style={styles.textDados}>Gap Aniônico: {resultados.anionGap ? resultados.anionGap.toFixed(2) : 'N/A'}</Text>
                </View>
            }
            {resultados.anionGap !== null && resultados.anionGapCorrected !== null && 
                <View style={styles.resultsContainer}>
                    <Text style={styles.resultTitle}>Resultados:</Text>
                    <Text style={styles.textDados}>Gap Aniônico: {resultados.anionGap ? resultados.anionGap.toFixed(2) : 'N/A'}</Text>
                    <Text style={styles.textDados}>Gap Aniônico Corrigido: {resultados.anionGapCorrected ? resultados.anionGapCorrected.toFixed(2) : 'N/A'}</Text>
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
        fontSize: 18,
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