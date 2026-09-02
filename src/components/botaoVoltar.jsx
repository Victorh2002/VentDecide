import { useContext } from 'react';
import { IconButton } from 'react-native-paper';
import { ThemeContext } from '../contexts/ThemeContext';

const BotaoVoltar = ({ onPress, style }) => {
    const { getColourElement } = useContext(ThemeContext);

    return(
        <IconButton
            icon="arrow-left"
            iconColor={getColourElement('iconButton')}
            mode='contained'
            containerColor={getColourElement('iconButtonBackground')}
            size={20}
            onPress={onPress}
            style={style}
        />
    );
};

export default BotaoVoltar;