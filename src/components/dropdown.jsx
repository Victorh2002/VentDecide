import { useState, useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { ThemeContext } from '../contexts/ThemeContext';

const DropdownComponent = ({ data, label, value, onChange }) => {
    const [isFocus, setIsFocus] = useState(false);

    const { getColourElement } = useContext(ThemeContext);

    return (
        <View style={styles.container}>
            <Dropdown
                style={[styles.dropdown, {backgroundColor: getColourElement('input')}]}
                placeholderStyle={[styles.placeholderStyle, {color: getColourElement('placeholder')}]}
                selectedTextStyle={[styles.selectedTextStyle, {color: getColourElement('inputText')}]}
                inputSearchStyle={[styles.inputSearchStyle, {backgroundColor: getColourElement('input')}]}
                containerStyle={{backgroundColor: getColourElement('input')}}
                itemTextStyle={{color: getColourElement('inputText')}}
                activeColor={getColourElement('input')}
                iconStyle={styles.iconStyle}
                data={data}
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? label : '...'}
                searchPlaceholder="Pesquisar..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={item => {
                    onChange(item.value);
                    setIsFocus(false);
                }}
            />
        </View>
    );
};

export default DropdownComponent;

const styles = StyleSheet.create({
    container: {
        marginTop: 5,
        marginBottom: 25,
    },
    dropdown: {
        height: 50,
        borderColor: 'gray',
        width: "80%",
        borderWidth: 1,
        borderRadius: 4,
        paddingHorizontal: 15,
        backgroundColor: "#D9D9D9",
        color: "#1E1E1E", 
    },
    icon: {
        marginRight: 5,
    },
    placeholderStyle: {
        fontSize: 16
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
});