import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SuggestionBox = ({ title, content }) => {
    if (!content) {
        return null; // Não renderiza nada se não houver conteúdo
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.content}>{content}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f0f0f0', 
        borderRadius: 8,
        padding: 16,
        marginBottom: 20, // Espaço antes do próximo elemento
        borderWidth: 1,
        borderColor: '#e2e8f0', // Borda sutil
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