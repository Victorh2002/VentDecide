import React, { useContext, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { IconButton } from 'react-native-paper';
import BotaoLogout from '../components/botaoLogout';
import Botao from '../components/botao';
import { AuthContext } from '../contexts/AuthContext';
import { CasoContext } from '../contexts/CasoContext';

export function MenuScreen({ navigation }) {
    const { logout, isLoading, token } = useContext(AuthContext);
    const { casos, casoAtual, isLoadingCasos, todosCasos, deletarCaso, carregarCaso } = useContext(CasoContext);

    useFocusEffect(
        useCallback(() => {
            console.log("Tela de Menu em foco, buscando casos...", token);
            todosCasos();

            return () => console.log("Tela de Menu perdeu o foco.");
        }, []) 
    );

    if (!isLoading && isLoadingCasos) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const handleCasoEstudoPress = (caso) => {
        navigation.navigate('CasoEstudo');
    };

    const handleDeletar = (casoId) => {
        Alert.alert(
            "Quer excluir esse caso?",
            "Essa ação não pode ser desfeita.",
            [
                {
                    text: "Sim",
                    onPress: () => deletarCaso(casoId),
                },
                {
                    text: "Não",
                    style: "cancel",
                }
            ]
        );
    };
    
    const handleCarregar = (caso) => {
        carregarCaso(caso);
        navigation.navigate("CasoEstudo");
    }

    const handleLogout = () => {
        logout();
    };

    return (
        <View style={styles.container}>
            <BotaoLogout onPress={handleLogout} style={styles.botaoLogout}/>
            <Botao style={styles.botaoTop} textoBotao="Novo Caso de Estudo" corBotao="#14AE5C" onPress={handleCasoEstudoPress}/>
            <View style={styles.separator} />
            {casos.map((caso) => {
                return (
                <View style={styles.containerCaso}>
                    <Botao style={styles.botaoBottom} textoBotao={caso.caseName} corBotao="#14AE5C" onPress={() => handleCarregar(caso)}/>
                    <IconButton icon="trash-can-outline" size={30} style={styles.icon} onPress={() => handleDeletar(caso.id)}/>
                </View>); 
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
    containerCaso: {
        flexDirection: 'row',     // Alinha os itens na horizontal (lado a lado)
        alignItems: 'center',    // Alinha os itens verticalmente no centro
        justifyContent: 'space-between', // Joga um item para cada ponta
        marginBottom: 24,
        alignSelf: "center",
    },
    icon: {
    },
    botaoBottom: {
        width: "70%",
        borderRadius: 8,
        marginLeft: 20
    },
    botaoTop: {
        width: '80%',
        borderRadius: 8,
        marginTop: "30%",
        marginBottom: 30
    },
    botaoVoltar: {
        position: "absolute",
        top: 20, 
        left: 15,
        width: 50,
        height: 50,
        borderRadius: 50
    },
    botaoLogout: {
        position: "absolute",
        top: 20, 
        right: 15,
        width: 50,
        height: 50,
        borderRadius: 50
    },
    separator: {
        height: 1, // Espessura da linha
        width: '80%', // Largura
        backgroundColor: '#000000', // Cor da linha
        marginVertical: 10, // Espaçamento
        marginBottom: 31,
    },
});