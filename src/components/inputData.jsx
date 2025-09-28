import React, { useState } from 'react';
import { View, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { TextInput, PaperProvider, Button } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';

const InputData = ({ style, value, onChange: onDateChange }) => {
    const [showPicker, setShowPicker] = useState(false);
    
    const currentDate = value instanceof Date ? value : new Date();

    const onChangeInternal = (event, selectedDate) => {
        setShowPicker(false);

        if (selectedDate) {
            onDateChange(selectedDate);
        }
    };

    return (
        <View>
            <TouchableOpacity activeOpacity={0.8} onPress={() => setShowPicker(true)}>
                <TextInput
                    label="Data de Nascimento"
                    value={value ? value.toLocaleDateString('pt-BR') : ''}
                    editable={false}
                    style={style}
                    mode="outlined"
                    right={<TextInput.Icon icon="calendar" />}
                />
            </TouchableOpacity>
            {showPicker && (
                <DateTimePicker
                    mode="date"
                    display="default"
                    value={currentDate}
                    onChange={onChangeInternal}
                />
            )}
        </View>
    );
};

export default InputData;