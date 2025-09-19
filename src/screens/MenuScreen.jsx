import React, { useContext, useEffect } from 'react';
import { CommonActions } from '@react-navigation/native';
import { View, Text, StyleSheet } from 'react-native';
import BotaoVoltar from '../components/botaoVoltar';
import BotaoLogout from '../components/botaoLogout';
import Botao from '../components/botao';
import InputTexto from '../components/inputTexto'
import { AuthContext } from '../contexts/AuthContext';

export function MenuScreen({ navigation }) {
    const { logout, token } = useContext(AuthContext);

    const handleVoltarPress = () => {
        console.log(token);
    };

    const handleCasoEstudoPress = () => {
        navigation.navigate('CasoEstudo');
    };

    const handleLogout = () => {
        logout();
    };

    return (
        <View style={styles.container}>
            <BotaoLogout onPress={handleLogout} style={styles.botaoLogout}/>
            <Botao style={styles.botaoTop} textoBotao="Novo Caso de Estudo" corBotao="#14AE5C" onPress={handleCasoEstudoPress}/>
            <Botao style={styles.botaoBottom} textoBotao="Caso de Estudo Salvos" corBotao="#14AE5C" onPress={handleVoltarPress}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    botaoBottom: {
        width: '60%',
        borderRadius: 8,
        bottom: "-10%",
    },
    botaoTop: {
        width: '60%',
        borderRadius: 8,
        top: "-10%",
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
    }
});