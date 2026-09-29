import { useContext, useEffect, useState } from 'react';
import { Menu, MenuItem } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router';
import Botao from './Botao';
import DialogComponent from './DialogComponent.jsx';
import AuthContext from '../contexts/AuthContext.js';
import { DarkThemeContext } from '../contexts/DarkThemeContext';

const MenuOpcoes = ({stylesMenu, stylesBotao}) => {
    const { logout } = useContext(AuthContext);
    const { darkMode, changeMode, getColourElement } = useContext(DarkThemeContext);

    const [visible, setVisible] = useState(false);
    const [visibleDialog, setVisibleDialog] = useState(false);
    const [dialogText, setDialogText] = useState({
        title: '',
        text: '',
        action: [
            {
                name: '',
                func: ''
            }
        ]
    })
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

    const handleVisibleDialog = () => {
        setVisibleDialog(!visibleDialog);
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
        setDialogText({
            title: 'Deslogar',
            text: 'Deseja deslogar do VentDecide?',
            action: [
                {
                    name: 'Sim',
                    func: async () => {
                        const response = await logout();
                        if (response) { navigate("/", { replace: true })}
                        else { setVisibleDialog(false) };
                    }
                },
                {
                    name: 'Não',
                    func: () => setVisibleDialog(false)
                }
            ]
        });
        handleVisibleDialog();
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
            <DialogComponent visible={visibleDialog} onClose={handleVisibleDialog} DialogTitulo={dialogText.title} DialogTexto={dialogText.text} DialogAction={dialogText.action}/>
        </>
    );
};

export default MenuOpcoes