import { useContext } from 'react';
import { IconButton } from 'react-native-paper';
import { ThemeContext } from '../contexts/ThemeContext';

const BotaoIcon = ({ icon, onPress, style }) => {
    const { getColourElement } = useContext(ThemeContext);

    return (
        <IconButton
            icon={icon}
            iconColor={getColourElement('iconButton')}
            mode='contained'
            containerColor={getColourElement('iconButtonBackground')}
            size={20}
            onPress={onPress}
            style={style}
        />
    );
};

export default BotaoIcon;