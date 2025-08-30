import React from 'react';
import { IconButton, MD3Colors } from 'react-native-paper';

const BotaoVoltar = ({ onPress, style }) => (
    <IconButton
        icon="arrow-left"
        iconColor="#F5F5F5"
        mode='contained'
        containerColor='#2C2C2C'
        size={20}
        onPress={onPress}
        style={style}
    />
);

export default BotaoVoltar;