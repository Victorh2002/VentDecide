import * as React from 'react';
import { TextInput } from 'react-native-paper';

const InputTexto = ({ label, style, placeholder }) => {
    const [text, setText] = React.useState("");

    return (
        <TextInput label={label} value={text} placeholder={placeholder} style={style} onChangeText={text => setText(text)} underlineColor="transparent" activeUnderlineColor='black'/>
    );
};

export default InputTexto;
