import { useContext, useEffect, useState } from 'react';
import { Menu, MenuItem } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router';
import Botao from './Botao';
import { AuthContext } from '../contexts/AuthContext';
import { DarkThemeContext } from '../contexts/DarkThemeContext';

export const MenuOpcoes = ({stylesMenu, stylesBotao}) => {
    const { logout } = useContext(AuthContext);
    const { darkMode, changeMode, getColourElement } = useContext(DarkThemeContext);

    const [visible, setVisible] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    
    const navigate = useNavigate();

    const style = {
        /** @type {import('react').CSSProperties} */
        menu: {
            ...stylesMenu,
            /** @type {import('react').CSSProperties} */
            '.MuiPaper-root': {
                backgroundColor: getColourElement('menu'),
                color: getColourElement('text')
            },
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                color: getColourElement('ripple')
            }
        },
    };

    const handleDisableMenu = () => {
        setAnchorEl(null);
        setVisible(!visible);
    };

    const handleShowMenu = (event) => {
        setAnchorEl(event.currentTarget);
        setVisible(!visible);
    };

    const handleLogout = async () => {
        const response = await logout();
        if (response) {
            navigate("/", { replace: true });
        } else {
            navigate("/", { replace: true });
        }
    };

    return (
        <>
            <Botao style={stylesBotao} onClick={handleShowMenu}> 
                <MenuIcon/>
            </Botao>
            <Menu
                anchorEl={anchorEl}
                open={visible}
                onClose={handleDisableMenu}
                sx={style.menu}
            >
                <MenuItem onClick={handleLogout}><LogoutIcon/>⠀Sair do VentDecide</MenuItem>
                <MenuItem onClick={changeMode}>{darkMode ? <LightModeIcon/> : <DarkModeIcon/>}⠀{darkMode ? "Modo Claro" : "Modo Escuro"}</MenuItem>
            </Menu>
        </>
    );
};