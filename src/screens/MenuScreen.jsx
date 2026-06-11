import React, { useContext, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from 'react-native-paper';
import BotaoIcon from '../components/botaoIcon';
import Botao from '../components/botao';
import { AuthContext } from '../contexts/AuthContext';
import { CasoContext } from '../contexts/CasoContext';

export function MenuScreen({ navigation }) {
    const { logout, isLoading } = useContext(AuthContext);
    const { casos, isLoadingCasos, todosCasos, deletarCaso, carregarCaso, limparCaso } = useContext(CasoContext);

    useFocusEffect(
        useCallback(() => {
            todosCasos();

            return;
        }, []) 
    );

    if (!isLoading && isLoadingCasos) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const handleNovoCaso = () => {
        limparCaso();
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
    
    const handleCarregarCaso = (caso) => {
        carregarCaso(caso);
        navigation.navigate("CasoEstudo");
    }

    const handleLogout = () => {
        Alert.alert(
            "Deslogar",
            "Dejesa deslogar do VentDecide?",
            [
                {
                    text: "Sim",
                    onPress: () => logout()
                },
                {
                    text: "Não",
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.background}>
            <BotaoIcon icon="logout-variant" onPress={handleLogout} style={styles.botaoLogout}/>
            <ScrollView 
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Botao style={styles.botaoTop} textoBotao="Novo Caso de Estudo" corBotao="#4169E1" onPress={handleNovoCaso}/>
                <View style={styles.separator} />
                {casos.map((caso, index) => {
                    return (
                    <View key={index} style={styles.containerCaso}>
                        <Botao style={styles.botaoBottom} textoBotao={caso.caseName} corBotao="#4169E1" onPress={() => handleCarregarCaso(caso)}/>
                        <IconButton icon="trash-can-outline" size={30} style={styles.icon} onPress={() => handleDeletar(caso.id)}/>
                    </View>); 
                })}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: 'center'
    },
    background: {
        flex: 1,
        backgroundColor: '#F0F4F8',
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
        marginTop: "20%",
        marginBottom: 30
    },
    botaoLogout: {
        position: "absolute",
        top: 30, 
        right: 15,
        width: 50,
        height: 50,
        borderRadius: 50,
        zIndex: 1,
    },
    botaoSobre: {
        position: "absolute",
        top: 20, 
        left: 15,
        width: 50,
        height: 50,
        borderRadius: 50,
        zIndex: 1,
    },
    separator: {
        height: 1, // Espessura da linha
        width: '81%', // Largura
        backgroundColor: '#000000', // Cor da linha
        marginVertical: 10, // Espaçamento
        marginBottom: 31,
    },
});