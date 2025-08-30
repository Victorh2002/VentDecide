import * as React from 'react';
import { Button } from 'react-native-paper';

export const Botao = ({ onPress, style, corBotao, textoBotao }) => (
    <Button buttonColor={corBotao} mode="contained" onPress={onPress} style={style}>
        {textoBotao}
    </Button>
);
