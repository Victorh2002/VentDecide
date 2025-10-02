import * as React from 'react';
import { Button } from 'react-native-paper';

const Botao = ({ onPress, style, corBotao, textoBotao, corTexto }) => (
    <Button buttonColor={corBotao} mode="contained" onPress={onPress} style={style} textColor={corTexto}>
        {textoBotao}
    </Button>
);

export default Botao;
