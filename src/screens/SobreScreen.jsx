import { useContext } from 'react';
import { View, Text, StyleSheet, Linking, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Card } from 'react-native-paper';
import BotaoIcon from '../components/botaoIcon';
import { ThemeContext } from '../contexts/ThemeContext';

export const SobreScreen = ({ navigation }) => {
    const { getColourElement } = useContext(ThemeContext);

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: getColourElement('background') }]}>
            <BotaoIcon icon="arrow-left" onPress={() => navigation.goBack()} style={styles.botaoVoltar} />
            <ScrollView style={styles.container}>
                <Text style={[styles.title, { color: getColourElement('text') }]}>Sobre o VentDecide</Text>

                <Card style={styles.card}>
                    <Card.Content>
                        <Text style={styles.paragraph}>
                            O VentDecide é uma ferramenta de treinamento desenvolvida como Trabalho de Conclusão de Curso (TCC) com base em evidências científicas recentes e busca oferecer apoio prático e confiável para profissionais da saúde em situações de tomada de decisão clínica.
                        </Text>
                        <Text style={styles.paragraph}>
                            O aplicativo permite a criação e gerenciamento de casos clínicos, oferecendo suporte com cálculos e sugestões de parâmetros baseados nos dados inseridos.
                        </Text>
                        <Text style={styles.paragraph}>
                            Este aplicativo foi elaborado por Victor Hugo Franciscon e supervisionado por Heloise Manica Paris Teixeira, Monica Victoria dos Santos e Cátia Millene Dell’Agnolo em parceria com a equipe de desenvolvimento do VentDecide vinculada ao PROFURG - Mestrado Profissional em Gestão, Tecnologia e Inovação em Urgência e Emergência da Universidade Estadual de Maringá.
                        </Text>
                        <Text style={styles.paragraph}>
                            Para contato com os elaboradores, sugestões ou suporte técnico, nossa equipe está disponível pelo e-mail <Text style={styles.link} onPress={() => Linking.openURL('mailto:suporteventdecide@gmail.com')}>suporteventdecide@gmail.com</Text>. 
                        </Text>
                    </Card.Content>
                </Card>

                <Card style={styles.card}>
                    <Card.Content>
                        <Text style={styles.cardText}>Desenvolvido por</Text>
                        <View style={styles.authorContainer}>
                            <Avatar.Icon size={40} icon="account" />
                            <View style={styles.authorText}>
                                <Text style={styles.authorName}>Victor Hugo Franciscon</Text>
                                <Text style={styles.link} onPress={() => Linking.openURL('https://github.com/victorh2002')}>
                                    github.com/victorh2002 
                                </Text>
                            </View>
                        </View>
                    </Card.Content>
                </Card>

                <Card style={styles.card}>
                    <Card.Content>
                        <Text style={styles.cardText}>Colaboração com</Text>
                        <View style={styles.colabContainer}>
                            <Image style={styles.imagem} source={require('../assets/logoprofurg.png')}></Image>
                        </View>
                    </Card.Content>
                </Card>

                <Card style={styles.cardBottom}>
                    <Card.Content>
                        <Text style={styles.cardText}>Apoiado por</Text>
                        <View style={styles.colabContainer}>
                            <Image style={styles.imagem} source={require('../assets/logouem.png')}></Image>
                        </View>
                    </Card.Content>
                </Card>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    container: {
        padding: 20,
    },
    botaoVoltar: {
        position: "absolute",
        top: 30, 
        left: 15,
        width: 50,
        height: 50,
        borderRadius: 50,
        zIndex: 1
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 50,
        marginBottom: 20,
        textAlign: 'center',
    },
    card: {
        marginBottom: 20,
    },
    cardBottom: {
        marginBottom: 50,
    },
    cardText: {
        marginBottom: 10,
    },
    paragraph: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 10,
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    colabContainer: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    authorText: {
        marginLeft: 15,
    },
    authorName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    link: {
        color: '#007BFF',
    },
    imagem: {
        width: 200,
        height: 200,
    }
});