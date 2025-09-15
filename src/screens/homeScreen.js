import { StyleSheet, View, Image } from 'react-native';
import { Botao } from "../components/botao.js";

export function HomeScreen({navigation}) {
    const handleEntrarPress  = () => {
        navigation.navigate('Menu');
    };

    return (
        <View style={styles.container}>
            <Image style={styles.imagem} source={require('../assets/logoventdecide.png')}></Image>
            <Botao style={styles.botao} textoBotao="Entrar" corBotao="#14AE5C" onPress={handleEntrarPress}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
    },
    botao: {
        width: '60%',
        borderRadius: 8
    },
    imagem: {
        width: 250,
        height: 250,
        marginTop: "20%",
        marginBottom: "40%",
    }
});
