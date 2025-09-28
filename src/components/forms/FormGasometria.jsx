import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import InputTexto from '../inputTexto'
import Botao from '../botao';
import { CasoContext } from '../../contexts/CasoContext';
import { calculosService } from '../../utils/calculosService';

const CONDICOES_PREVIAS = [
    { key: 'DPOC', label: 'DPOC' },
    { key: 'Asma Grave', label: 'Asma Grave' },
    { key: 'ICC', label: 'Insuficiência Cardíaca Congestiva (ICC)' },
    { key: 'Diabetes Mellitus', label: 'Diabetes Mellitus' },
    { key: 'DRC', label: 'Doença Renal Crônica (DRC)' },
    { key: 'Imunossupressão', label: 'Imunossupressão' },
    { key: 'HAS', label: 'Hipertensão Arterial Sistêmica (HAS)' },
];

export function FormGasometria({onCalculoCompleto}){
    const { casoAtual, atualizarDadosCaso } = useContext(CasoContext);

    const [resultados, setResultados] = useState({
        pao2Fio2: null,
        anionGap: null,
        acidBaseStatus: null,
    });


    const handleCalcular = () => {
        const { ph, paco2, hco3, pao2, fio2_gasometry, na, cl } = casoAtual;

        const pao2Fio2Result = calculosService.calculatePao2Fio2(pao2, fio2_gasometry);
        const anionGapResult = calculosService.calculateAnionGap(na, cl, hco3);
        const acidBaseStatusResult = calculosService.interpretAcidBase(ph, paco2, hco3);
        
        setResultados({
            pao2Fio2: pao2Fio2Result,
            anionGap: anionGapResult,
            acidBaseStatus: acidBaseStatusResult,
        });

        atualizarDadosCaso({
            pao2Fio2Ratio: pao2Fio2Result,
            anionGap: anionGapResult,
            acidBaseStatus: acidBaseStatusResult,
        });

        console.log(casoAtual);
        
        if (onCalculoCompleto) {
            onCalculoCompleto();
        }
    };

    return (
        <View style={styles.formContainer}>
            <Text style={styles.title}>Dados da Gasometria</Text>
            <InputTexto
                label="pH"
                placeholder="7.35 - 7.45"
                style={styles.input}
                value={String(casoAtual.ph || '')}
                onChangeText={(value) => atualizarDadosCaso({ ph: value })}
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
                label="FiO₂ (%)"
                placeholder="21 - 100"
                style={styles.input}
                value={String(casoAtual.fio2_gasometry || '')}
                onChangeText={(value) => atualizarDadosCaso({ fio2_gasometry: value })}
            />
            <Botao style={styles.botao} textoBotao="Calcular" corBotao="#14AE5C" onPress={handleCalcular}/>
            {resultados.pao2Fio2 !== null && resultados.anionGap !== null && resultados.acidBaseStatus !== null && 
                <View style={styles.resultsContainer}>
                    <Text style={styles.resultTitle}>Resultados:</Text>
                    <Text style={styles.textDados}>Relação PaO₂/FiO₂: {resultados.pao2Fio2 ? resultados.pao2Fio2.toFixed(2) : 'N/A'}</Text>
                    <Text style={styles.textDados}>Gap Aniônico: {resultados.anionGap ? resultados.anionGap.toFixed(2) : 'N/A'}</Text>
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
        backgroundColor: '#f0f0f0', 
        borderRadius: 8 ,
        marginBottom: 31
    },
    resultTitle: { 
        fontWeight: 'bold',
        fontSize: 18, 
        marginBottom: 5 
    }
});