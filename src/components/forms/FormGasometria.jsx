import { useContext, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import InputTexto from '../inputTexto'
import Botao from '../botao';
import { CasoContext } from '../../contexts/CasoContext';
import { ThemeContext } from '../../contexts/ThemeContext';
import { calculosService } from '../../utils/calculosService';
import { validateStep } from '../../utils/validationService';

export function FormGasometria({setShowProximoBotao, scrollToEnd}){
    const { casoAtual, atualizarDadosCaso, handleDecimal } = useContext(CasoContext);
    const { getColourElement } = useContext(ThemeContext);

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
            <Text style={[styles.title, { color: getColourElement('text') }]}>Dados da Gasometria</Text>
            <InputTexto
                label="pH"
                placeholder="7.35 - 7.45"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.ph || '').replace(".", ",")}
                onChangeText={(value) => atualizarDadosCaso({ ph: handleDecimal(value) })}
            />
            <InputTexto
                label="PaCO₂ (mmHg)"
                placeholder="35 - 45"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.paco2 || '')}
                onChangeText={(value) => atualizarDadosCaso({ paco2: value })}
            />
            <InputTexto
                label="PaO₂ (mmHg)"
                placeholder="80 - 100"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.pao2 || '')}
                onChangeText={(value) => atualizarDadosCaso({ pao2: value })}
            />
            <InputTexto
                label="HCO₃⁻ (mEq/L)"
                placeholder="22 - 26"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.hco3 || '')}
                onChangeText={(value) => atualizarDadosCaso({ hco3: value })}
            />
            <InputTexto
                label="Excesso de Base (BE) (mEq/L)"
                placeholder="-2 - +2"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.be || '')}
                onChangeText={(value) => atualizarDadosCaso({ be: value })}
            />
            <InputTexto
                label="SaO₂ (%)"
                placeholder="95 - 100"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.sao2 || '')}
                onChangeText={(value) => atualizarDadosCaso({ sao2: value })}
            />
            <InputTexto
                label="FiO₂ (%)"
                placeholder="21 - 100"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.fio2_gasometry || '')}
                onChangeText={(value) => atualizarDadosCaso({ fio2_gasometry: value })}
            />
            <InputTexto
                label="Ppico (cmH₂O)"
                placeholder="<35"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.ppico || '')}
                onChangeText={(value) => atualizarDadosCaso({ ppico: value })}
            />
            <InputTexto
                label="Pplato (cmH₂O)"
                placeholder="≤30"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.pplato || '')}
                onChangeText={(value) => atualizarDadosCaso({ pplato: value })}
            />

            <Botao style={styles.botao} textoBotao="Calcular" corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={handleCalcular}/>

            {resultados.pao2Fio2 !== null && resultados.acidBaseStatus !== '' && 
                <View style={[styles.resultsContainer, { backgroundColor: getColourElement('reusultBoxBackground'), borderColor: getColourElement('reusultBoxBorder')}]}>
                    <Text style={[styles.resultTitle, { color: getColourElement('text') }]}>Resultados:</Text>
                    <Text style={[styles.textDados, { color: getColourElement('text') }]}>Relação PaO₂/FiO₂: {resultados.pao2Fio2 ? resultados.pao2Fio2.toFixed(2) : 'N/A'}</Text>
                    <Text style={[styles.textDados, { color: getColourElement('text') }]}>Interpretação Ácido-Base: {resultados.acidBaseStatus || 'N/A'}</Text>
                </View>
            }
        </View>
    );
}

const styles = StyleSheet.create({
    formContainer: {
        paddingTop: 50,
        paddingHorizontal: '5%',
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 10,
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
    input: {
        marginBottom: 25,
        width: "80%",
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