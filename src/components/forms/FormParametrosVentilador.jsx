import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import InputTexto from '../inputTexto'
import DropdownComponent from '../dropdown';
import { CasoContext } from '../../contexts/CasoContext';
import { ThemeContext } from '../../contexts/ThemeContext';
import { calculosService } from '../../utils/calculosService';
import SuggestionBox from '../suggestionBox'; 

const modoVentilatorio = [
    { label: 'VCV', value: 'vcv' },
    { label: 'PCV', value: 'pcv' },
    { label: 'PSV', value: 'psv' },
];

export function FormParametrosVentilador(){
    const { casoAtual, atualizarDadosCaso, handleDecimal } = useContext(CasoContext);
    const { getColourElement } = useContext(ThemeContext);
    const [suggestionText, setSuggestionText] = useState('');

    useEffect(() => {
        const pesoPredito = calculosService.calculatePredictedWeight(casoAtual.height, casoAtual.gender);

        let suggestions = calculosService.getVentilationSuggestions(casoAtual.intubationReasons, pesoPredito);

        if (casoAtual.ventilationMode === "") {
            suggestions = calculosService.getVentilationSuggestions(casoAtual.intubationReasons, pesoPredito);
            atualizarDadosCaso({
                ventilationMode: "vcv",
                vt_vcv: suggestions.vt_vcv,
                rr: suggestions.rr,
                peep: suggestions.peep,
                ti_vcv: suggestions.ti_vcv,
            });   
        }

        let text = 'Com base nos dados fornecidos, aqui estão algumas recomendações como ponto de partida.\n\n';

        text += `• Protocolo Sugerido: VT de ${suggestions.vt_vcv} ml, RR de ${suggestions.rr} ipm, PEEP de ${suggestions.peep} cmH₂O, Ti de ${suggestions.ti_vcv}s.`; 

        if (casoAtual.ph) {
            const extraSuggestions = calculosService.getGasometrySuggestions({
                ph: casoAtual.ph,
                paco2: casoAtual.paco2,
                pao2Fio2Ratio: casoAtual.pao2Fio2Ratio
            });

            if (extraSuggestions.length > 0) {
                text += '\n\nSugestões Adicionais (com base na Gasometria):\n\n';
                text += extraSuggestions.join('\n');
            }
        }

        setSuggestionText(text);
    }, []);

    return (
        <View style={styles.formContainer}>
            <Text style={[styles.title, { color: getColourElement('text') }]}>Parâmetros Ventilatórios</Text>
            <SuggestionBox 
                title="Sugestões de Parâmetros Iniciais:"
                content={suggestionText}
            />
            <DropdownComponent
                data={modoVentilatorio}
                label="Modo Ventilatório"
                value={casoAtual.ventilationMode}
                onChange={(value) => atualizarDadosCaso({ ventilationMode: value })} 
            />
            {casoAtual.ventilationMode === "vcv" && 
                <View> 
                    <InputTexto
                        label="Volume Corrente (VT)"
                        placeholder="Digite o VT"
                        style={[styles.input, { backgroundColor: getColourElement('input') }]}
                        value={String(casoAtual.vt_vcv || '')}
                        onChangeText={(value) => atualizarDadosCaso({ vt_vcv: value })}
                    />
                    <InputTexto
                        label="Fluxo (L/min)"
                        placeholder="Digite o Fluxo"
                        style={[styles.input, { backgroundColor: getColourElement('input') }]}
                        value={String(casoAtual.flow_vcv || '')}
                        onChangeText={(value) => atualizarDadosCaso({ flow_vcv: value })}
                    />
                    <InputTexto
                        label="Tempo Inspiratório (Ti)"
                        placeholder="Digite o Ti"
                        style={[styles.input, { backgroundColor: getColourElement('input') }]}
                        value={String(casoAtual.ti_vcv || '').replace(".", ",")}
                        onChangeText={(value) => atualizarDadosCaso({ ti_vcv: handleDecimal(value) })}
                    />
                </View>
            }

            {casoAtual.ventilationMode === "pcv" && 
                <View> 
                    <InputTexto
                        label="Pressão Inspiratória (PIP)"
                        placeholder="Digite a PIP"
                        style={[styles.input, { backgroundColor: getColourElement('input') }]}
                        value={String(casoAtual.pip_pcv || '')}
                        onChangeText={(value) => atualizarDadosCaso({ pip_pcv: value })}
                    />
                    <InputTexto
                        label="Tempo Inspiratório (Ti)"
                        placeholder="Digite o Ti"
                        style={[styles.input, { backgroundColor: getColourElement('input') }]}
                        value={String(casoAtual.ti_pcv || '').replace(".", ",")}
                        onChangeText={(value) => atualizarDadosCaso({ ti_pcv: handleDecimal(value) })}
                    />
                </View>
            }

            {casoAtual.ventilationMode === "psv" && 
                <View> 
                    <InputTexto
                        label="Pressão de Suporte (PS)"
                        placeholder="Digite a PS"
                        style={[styles.input, { backgroundColor: getColourElement('input') }]}
                        value={String(casoAtual.ps_psv || '')}
                        onChangeText={(value) => atualizarDadosCaso({ ps_psv: value })}
                    />
                    <InputTexto
                        label="PEEP (cmH₂O)"
                        placeholder="Digite a PEEP"
                        style={[styles.input, { backgroundColor: getColourElement('input') }]}
                        value={String(casoAtual.peep_psv || '')}
                        onChangeText={(value) => atualizarDadosCaso({ peep_psv: value })}
                    />
                    <InputTexto
                        label="Tempo Inspiratório (Ti)"
                        placeholder="Digite o Ti"
                        style={[styles.input, { backgroundColor: getColourElement('input') }]}
                        value={String(casoAtual.ti_vcv || '')}
                        onChangeText={(value) => atualizarDadosCaso({ ti_vcv: value })}
                    />
                </View>
            }
            <InputTexto
                label="Frequência Respiratória (RR)"
                placeholder="Digite a RR"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.rr || '')}
                onChangeText={(value) => atualizarDadosCaso({ rr: value })}
            />
            <InputTexto
                label="PEEP (cmH₂O)"
                placeholder="Digite a PEEP"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.peep || '')}
                onChangeText={(value) => atualizarDadosCaso({ peep: value })}
            />
            <InputTexto
                label="FiO₂ (%)"
                placeholder="Digite o FiO₂"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.fio2_ventilation || '')}
                onChangeText={(value) => atualizarDadosCaso({ fio2_ventilation: value })}
            />
            <InputTexto
                label="Trigger"
                placeholder="Digite o Trigger"
                style={[styles.input, { backgroundColor: getColourElement('input') }]}
                value={String(casoAtual.trigger || '')}
                onChangeText={(value) => atualizarDadosCaso({ trigger: value })}
            />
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
    formContainer: {
        paddingTop: 50,
        paddingHorizontal: '5%',
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 10,
    },
    input: {
        marginBottom: 25,
        width: "80%",
        backgroundColor: "#D9D9D9",
        color: "#1E1E1E",
    }
});