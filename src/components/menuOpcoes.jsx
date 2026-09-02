import { useContext } from 'react';
import { Alert} from 'react-native';
import { Menu } from 'react-native-paper';

import { AuthContext } from '../contexts/AuthContext';
import { ThemeContext } from '../contexts/ThemeContext';

export const MenuOpcoes = ({ visible, onDismiss, anchor, contentStyle}) => {
    const { changeMode, getColourElement } = useContext(ThemeContext);
    const { logout } = useContext(AuthContext);

    const handleLogout = () => {
        Alert.alert(
            "Deslogar",
            "Dejesa deslogar do VentDecide?",
            [
                {
                    text: "Sim",
                    onPress: () => logout()
                },
                {
                    text: "Não",
                }
            ]
        );
    };

    return (
        <Menu
            visible={visible}
            onDismiss={onDismiss}
            anchor={anchor}
            contentStyle={contentStyle} 
        >
            <Menu.Item 
                style={{ backgroundColor: getColourElement('menu') }} 
                rippleColor={getColourElement('ripple')} 
                titleStyle={{ color: getColourElement('text')}}
                theme={{ colors: { onSurfaceVariant: getColourElement('icon') } }} // muda a cor dos ícones 
                leadingIcon="logout-variant" 
                onPress={handleLogout} 
                title="Sair do VentDecide" 
            />
            <Menu.Item 
                style={{ backgroundColor: getColourElement('menu') }} 
                rippleColor={getColourElement('ripple')} 
                titleStyle={{ color: getColourElement('text')}} 
                theme={{ colors: { onSurfaceVariant: getColourElement('icon') } }} // muda a cor dos ícones
                leadingIcon="theme-light-dark"
                onPress={changeMode} 
                title="Modo Escuro" 
            />
        </Menu>
    );
};

export default MenuOpcoes;