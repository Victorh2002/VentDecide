import * as React from 'react';
import { Button } from 'react-native-paper';

const Botao = ({ onPress, style, corBotao, textoBotao }) => (
    <Button buttonColor={corBotao} mode="contained" onPress={onPress} style={style}>
        {textoBotao}
    </Button>
);

export default Botao;
