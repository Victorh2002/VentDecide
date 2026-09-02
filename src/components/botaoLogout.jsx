import { useContext } from 'react';
import { IconButton } from 'react-native-paper';
import { ThemeContext } from '../contexts/ThemeContext';

const BotaoLogout = ({ onPress, style }) => {
    const { getColourElement } = useContext(ThemeContext);

    return (
        <IconButton
            icon="logout-variant"
            iconColor={getColourElement('iconButton')}
            mode='contained'
            ccontainerColor={getColourElement('iconButtonBackground')}
            size={20}
            onPress={onPress}
            style={style}
        />
    );
};

export default BotaoLogout;