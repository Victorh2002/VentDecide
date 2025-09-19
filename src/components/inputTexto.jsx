import * as React from 'react';
import { TextInput } from 'react-native-paper';

const InputTexto = ({ label, style, placeholder, value, onChangeText, right }) => {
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
            right={right}
        />
    );
};

export default InputTexto;