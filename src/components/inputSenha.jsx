import * as React from 'react';
import { TextInput } from 'react-native-paper';

const inputSenha = ({ label, style, placeholder, value, onChangeText }) => {
    return (
        <TextInput 
            label={label} 
            mode='outlined' 
            placeholder={placeholder} 
            style={style} 
            value={value} 
            onChangeText={onChangeText} 
            underlineColor="transparent" 
            activeUnderlineColor='black'
            activeOutlineColor='#4169E1'
            secureTextEntry
        />
    );
};

export default inputSenha;