import * as React from 'react';
import { Button } from 'react-native-paper';

const Botao = ({ onPress, style, corBotao, textoBotao, corTexto, labelStyle }) => (
    <Button buttonColor={corBotao} mode="contained" onPress={onPress} style={style} labelStyle={labelStyle} textColor={corTexto}>
        {textoBotao}
    </Button>
);

export default Botao;
