import { useContext } from 'react';
import { TextInput } from 'react-native-paper';
import { ThemeContext } from '../contexts/ThemeContext';

const inputSenha = ({ label, style, placeholder, value, onChangeText }) => {
    const { getColourElement } = useContext(ThemeContext);

    return (
        <TextInput 
            label={label}
            color 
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
            secureTextEntry
        />
    );
};

export default inputSenha;