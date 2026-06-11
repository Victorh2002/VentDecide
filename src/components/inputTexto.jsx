import * as React from 'react';
import { TextInput } from 'react-native-paper';

const InputTexto = ({ label, style, placeholder, value, onChangeText, maxLength, multiline }) => {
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
            maxLength={maxLength}
            multiline={multiline}
        />
    );
};

export default InputTexto;