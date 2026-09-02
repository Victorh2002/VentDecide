import { useContext } from 'react';
import { TextInput } from 'react-native-paper';
import { ThemeContext } from '../contexts/ThemeContext';

const InputTexto = ({ label, style, placeholder, value, onChangeText, maxLength, multiline, keyboardType }) => {
    const { getColourElement } = useContext(ThemeContext);

    return (
        <TextInput 
            label={label} 
            mode='outlined' 
            placeholder={placeholder}
            placeholderTextColor={getColourElement('placeholder')}  
            style={style}
            textColor={getColourElement('inputText')} 
            value={value} 
            onChangeText={onChangeText} 
            underlineColor="transparent" 
            activeOutlineColor={getColourElement('outlineInput')}
            theme={{
                colors: {
                    onSurfaceVariant: getColourElement('placeholder')
                }
            }}
            maxLength={maxLength}
            multiline={multiline}
            keyboardType={keyboardType}
        />
    );
};

export default InputTexto;