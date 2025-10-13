import React from 'react';
import { IconButton } from 'react-native-paper';

const BotaoIcon = ({ icon, onPress, style }) => (
    <IconButton
        icon={icon}
        iconColor="#F5F5F5"
        mode='contained'
        containerColor='#2C2C2C'
        size={20}
        onPress={onPress}
        style={style}
    />
);

export default BotaoIcon;