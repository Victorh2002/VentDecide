import React, { useState } from 'react';
import { View, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { TextInput, PaperProvider, Button } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';

const InputData = ({ style }) => {
    const [showPicker, setShowPicker] = useState(false);
    const [date, setDate] = useState(new Date());

    const onChange = (event, selectedDate) => {
        setShowPicker(false);
        
        if (selectedDate) {
            setDate(selectedDate);
        }
    };

    return (
        <View>
            <TouchableOpacity activeOpacity={0.8} onPress={() => setShowPicker(true)}>
                <TextInput
                    label="Data de Nascimento"
                    value={date.toLocaleDateString('pt-BR')}
                    editable={false}
                    onPressIn={() => {console.log("teste")}} // Aciona o seletor ao tocar
                    style={style}
                />
            </TouchableOpacity>
            {showPicker && (
                <DateTimePicker
                    mode="date"
                    display="default"
                    value={date}
                    onChange={onChange}
                />
            )}
        </View>
    );
};

export default InputData;