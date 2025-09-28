import * as React from 'react';
import { TextInput } from 'react-native-paper';

const InputTexto = ({ label, style, placeholder, value, onChangeText, multiline }) => {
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
            multiline={multiline}
        />
    );
};

export default InputTexto;