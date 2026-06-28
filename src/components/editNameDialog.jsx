import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { Button, Dialog, Portal, TextInput } from 'react-native-paper';

const EditNameDialog = ({ visible, onDismiss, onSave, initialValue = '' }) => {
    const [text, setText] = useState(initialValue);

    useEffect(() => {
        setText(initialValue);
    }, [initialValue]);

    const handleSave = () => {
        onSave(text);
        onDismiss(); 
    };

    return (
        <Portal>
            <Dialog visible={visible} onDismiss={onDismiss}>
                <Dialog.Title>Editar Nome do Caso</Dialog.Title>
                <Dialog.Content>
                    <TextInput
                        label="Novo nome"
                        value={text}
                        onChangeText={setText}
                        mode="outlined"
                        autoFocus
                        activeOutlineColor='#4169E1'
                    />
                </Dialog.Content>
                <Dialog.Actions>
                    <Button textColor='#4169E1' onPress={onDismiss}>Cancelar</Button>
                    <Button textColor='#4169E1' onPress={handleSave}>Salvar</Button>
                </Dialog.Actions>
            </Dialog>
        </Portal>
    );
};

export default EditNameDialog;