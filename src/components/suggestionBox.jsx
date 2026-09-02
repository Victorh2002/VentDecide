import { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';

const SuggestionBox = ({ title, content }) => {
    const { getColourElement } = useContext(ThemeContext);

    if (!content) {
        return null; // Não renderiza nada se não houver conteúdo
    }

    return (
        <View style={[styles.container, {backgroundColor: getColourElement('reusultBoxBackground'), borderColor: getColourElement('reusultBoxBorder')}]}>
            <Text style={[styles.title, {color: getColourElement('text')}]}>{title}</Text>
            <Text style={[styles.content, {color: getColourElement('text')}]}>{content}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 8,
        padding: 16,
        marginBottom: 20, // Espaço antes do próximo elemento
        borderWidth: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    content: {
        fontSize: 16,
        lineHeight: 24, // Espaçamento entre linhas
    },
});

export default SuggestionBox;