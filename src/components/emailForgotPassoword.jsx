import { useState, useEffect, useContext } from 'react';
import { Button, Dialog, Portal, TextInput } from 'react-native-paper';
import { ThemeContext } from '../contexts/ThemeContext';

const EmailForgotPassword = ({ visible, onDismiss, onSave, initialValue = '' }) => {
    const [text, setText] = useState(initialValue);

    const { getColourElement } = useContext(ThemeContext);

    useEffect(() => {
        setText(initialValue);
    }, [initialValue]);

    const handleSave = () => {
        onSave(text);
        onDismiss(); 
    };

    return (
        <Portal>
            <Dialog visible={visible} onDismiss={onDismiss} style={{backgroundColor: getColourElement('background')}}>
                <Dialog.Title style={{color: getColourElement('text')}}>Digite o Email da Conta</Dialog.Title>
                <Dialog.Content>
                    <TextInput
                        label="Email"
                        value={text}
                        onChangeText={setText}
                        mode="outlined"
                        textColor={getColourElement('inputText')}
                        style={{backgroundColor: getColourElement('input')}}
                        autoFocus
                        activeOutlineColor={getColourElement('outlineInput')}
                    />
                </Dialog.Content>
                <Dialog.Actions>
                    <Button textColor={getColourElement('button')} onPress={onDismiss}>Cancelar</Button>
                    <Button textColor={getColourElement('button')} onPress={handleSave}>Enviar</Button>
                </Dialog.Actions>
            </Dialog>
        </Portal>
    );
};

export default EmailForgotPassword;