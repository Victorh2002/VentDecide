import React, { useContext, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BotaoVoltar from '../components/botaoVoltar';
import Botao from '../components/botao';
import InputTexto from '../components/inputTexto'
import { AuthContext } from '../contexts/AuthContext';

export function MenuScreen({ navigation }) {
    const handleVoltarPress = () => {
        navigation.goBack();
    };

    const handleCasoEstudoPress = () => {
        navigation.navigate('CasoEstudo');
    };

    const handleLogout = () => {
        logout();
        navigation.navigate('Home');
    };

    useEffect(() => {
        if (token == null) {
            navigation.navigate('Home');
        }
    }, []);

    const { isLoggedIn, logout, token } = useContext(AuthContext);

    return (
        <View style={styles.container}>
            <BotaoVoltar onPress={handleVoltarPress} style={styles.botaoVoltar}/>
            <Botao style={styles.botaoTop} textoBotao="Logout" corBotao="#14AE5C" onPress={handleLogout}/>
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
        top: 20, // Usar valores fixos é mais seguro para posição absoluta
        left: 15,
        width: 50,
        height: 50,
        borderRadius: 50
    }
});