import { useContext, useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, StyleSheet, ActivityIndicator, Alert, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton, Menu } from 'react-native-paper';

import BotaoIcon from '../components/botaoIcon';
import Botao from '../components/botao';
import { MenuOpcoes } from '../components/menuOpcoes';
import { AuthContext } from '../contexts/AuthContext';
import { CasoContext } from '../contexts/CasoContext';
import { ThemeContext } from '../contexts/ThemeContext';

export const MenuScreen = ({ navigation }) => {
    const windowDimensions = Dimensions.get('window');
    const screenDimensions = Dimensions.get('screen');

    const { logout, isLoadingAuth } = useContext(AuthContext);
    const { isLoadingTheme, getColourElement } = useContext(ThemeContext);
    const { casos, isLoadingCasos, todosCasos, deletarCaso, carregarCaso, limparCaso } = useContext(CasoContext);

    const [visible, setVisible] = useState(false);
    const [dimensions, setDimensions] = useState({
        window: windowDimensions,
        screen: screenDimensions,
    });

    useFocusEffect(
        useCallback(() => {
            todosCasos();

            return;
        }, []) 
    );

    useEffect(() => {
        const subscription = Dimensions.addEventListener(
            'change',
            ({window, screen}) => {
                setDimensions({window, screen});
            },
        );
        return () => subscription?.remove();
    });

    const handleShowMenu = () => {
        setVisible(!visible);
    };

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
    };

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: getColourElement('background') }]}>
            <BotaoIcon icon="menu" onPress={handleShowMenu} style={styles.botaoLogout}/>
            <ScrollView 
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Botao style={styles.botaoTop} textoBotao="Novo Caso de Estudo" corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={handleNovoCaso}/>
                <View style={[styles.separator, {backgroundColor: getColourElement('separator')}]} />
                {!isLoadingAuth && !isLoadingTheme && isLoadingCasos ? 
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <ActivityIndicator size="large" />
                    </View>
                :
                    casos.map((caso, index) => {
                        return (
                        <View key={index} style={styles.containerCaso}>
                            <Botao style={styles.botaoBottom} textoBotao={caso.caseName} corTexto={"#FFFFFF"} corBotao={getColourElement('button')} onPress={() => handleCarregarCaso(caso)}/>
                            <IconButton icon="trash-can-outline" iconColor={getColourElement('text')} size={30} style={styles.icon} onPress={() => handleDeletar(caso.id)}/>
                        </View>); 
                    })
                }
            </ScrollView>
            <MenuOpcoes
                visible={visible}
                onDismiss={handleShowMenu}
                anchor={{ x: dimensions.window.width - 20, y: 90 }}
                contentStyle={{ backgroundColor: getColourElement('menu') }} 
            />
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
        },
        containerCaso: {
            flexDirection: 'row',     // Alinha os itens na horizontal (lado a lado)
            alignItems: 'center',    // Alinha os itens verticalmente no centro
            justifyContent: 'space-between', // Joga um item para cada ponta
            marginBottom: 24,
            alignSelf: "center",
            width: '80%'
        },
        icon: {
            marginLeft: 15
        },
        botaoBottom: {
            width: "80%",
            borderRadius: 8,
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
            zIndex: 99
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
            marginBottom: 20,
        },
    });
