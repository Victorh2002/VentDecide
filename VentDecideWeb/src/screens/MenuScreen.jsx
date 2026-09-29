import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import Botao from '../components/Botao';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import MenuOpcoes from '../components/MenuOpcoes';
import DialogComponent from '../components/DialogComponent.jsx';
import AuthContext from '../contexts/AuthContext.js';
import { CasoContext } from '../contexts/CasoContext';
import { DarkThemeContext } from '../contexts/DarkThemeContext';

export const MenuScreen = () => {
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    // const { logout } = useContext(AuthContext);
    const { getColourElement } = useContext(DarkThemeContext);
    const { casos, todosCasos, deletarCaso, carregarCaso, limparCaso } = useContext(CasoContext);

    const [visible, setVisible] = useState(false);
    const [dialogText, setDialogText] = useState({
        title: '',
        text: '',
        action: ''
    });

    const [dimensions, setDimensions] = useState({
        height: window.innerHeight,
        width: window.innerWidth,
    });

    const navigate = useNavigate();

    const styles = {
        /** @type {import('react').CSSProperties} */
        background: {
            minHeight: '100vh',
            height: 'fit-content',
            backgroundColor: getColourElement('background')
        },
        /** @type {import('react').CSSProperties} */
        backgroundLandscape: {
            display: 'flex',
            height: '100vh',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: getColourElement('background')
        },
        /** @type {import('react').CSSProperties} */
        container: {
            marginLeft: 30,
            marginRight: 30,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            overflow: 'hidden'
        },
        /** @type {import('react').CSSProperties} */
        botaoMenu: {
            color: getColourElement('iconButton'),
            backgroundColor: getColourElement('iconButtonBackground'),
            width: windowWidth * 0.13,
            height: windowWidth * 0.13,
            minWidth: 0,
            top: 20,
            left: windowWidth - 65,
            position: 'fixed',
            padding: 0,
            borderRadius: 50,
            zIndex: 99,
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                width: windowWidth * 0.13,
                height: windowWidth * 0.13,
                color: getColourElement('ripple')
            },
            /** @type {import('react').CSSProperties} */
            '.MuiSvgIcon-root': {
                width: windowWidth * 0.07,
                height: windowWidth * 0.07,
            },
        },
        /**@type {import('react').CSSProperties} */
        botaoTop: {
            borderRadius: 1,
            margin: '0 auto',
            marginTop: 90,
            // '&:hover': {
            //     backgroundColor: '#2b4bb3'
            // },
            textTransform: 'none',
            width: '100%',
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                color: getColourElement('ripple')                   //Classe do efeito "ripple" do botão
            }
        },
        /**@type {import('react').CSSProperties} */
        botaoBottom: {
            borderRadius: 1,
            margin: '0 auto',
            // '&:hover': {
            //     backgroundColor: '#2b4bb3'
            // },
            textTransform: 'none',
            width: '80%',
            color: 'white',
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                color: getColourElement('ripple')                   //Classe do efeito "ripple" do botão
            }
        },
        /** @type {import('react').CSSProperties} */
        separator: {
            width: '100%',
            marginTop: 30,
            border: `1px solid ${getColourElement('separator')}`
        },
        /** @type {import('react').CSSProperties} */
        containerCaso: {
            flexDirection: 'row',     // Alinha os itens na horizontal (lado a lado)
            alignItems: 'center',    // Alinha os itens verticalmente no centro
            justifySelf: 'space-between', // Joga um item para cada ponta
            marginTop: 30,
            alignSelf: "center",
            width: '100%'
        },
        /** @type {import('react').CSSProperties} */
        botaoDeletar: {
            color: getColourElement('icon'),
            width: windowWidth * 0.10,
            height: windowWidth * 0.10,
            minWidth: 0,
            left: 20,
            padding: 0,
            borderRadius: 50,
            zIndex: 99,
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                width: windowWidth * 0.10,
                height: windowWidth * 0.10,
                color: getColourElement('ripple')
            },
            /** @type {import('react').CSSProperties} */
            '.MuiSvgIcon-root': {
                width: windowWidth * 0.07,
                height: windowWidth * 0.07,
            },
        },
        /** @type {import('react').CSSProperties} */
        botaoVoltar: {
            color: getColourElement('iconButton'),
            backgroundColor: getColourElement('iconButtonBackground'),
            width: windowWidth * 0.13,
            height: windowWidth * 0.13,
            minWidth: 0,
            top: 20,
            right: windowWidth - 65,
            position: 'fixed',
            padding: 0,
            borderRadius: 50,
            zIndex: 99,
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                width: windowWidth * 0.13,
                height: windowWidth * 0.13,
                color: getColourElement('ripple')
            },
            /** @type {import('react').CSSProperties} */
            '.MuiSvgIcon-root': {
                width: windowWidth * 0.07,
                height: windowWidth * 0.07,
            },
        },
        /** @type {import('react').CSSProperties} */
        botaoRadio: {
            color: getColourElement('text'),
            /** @type {import('react').CSSProperties} */
            '.MuiRadio-root': {
                color: getColourElement('text'),
                /** @type {import('react').CSSProperties} */
                '&.Mui-checked': {
                    color: getColourElement('button'),
                },
            },
        },
        /** @type {import('react').CSSProperties} */
        botaoCheckbox: {
            color: getColourElement('text'),
            /** @type {import('react').CSSProperties} */
            '.MuiCheckbox-root': {
                color: getColourElement('text'),
                /** @type {import('react').CSSProperties} */
                '&.Mui-checked': {
                    color: getColourElement('button'),
                },
            },
        },
    };

    window.addEventListener("resize", () => {
        setDimensions({
            height: window.innerHeight,
            width: window.innerWidth
        })
    });

    const handleVisibleDialog = () => {
        setVisible(!visible);
    };

    const handleNovoCaso = () => {
        limparCaso();
        navigate('/caso/1');
    };

    const handleCarregarCaso = (caso) => {
        carregarCaso(caso);
        navigate('/caso/1');
    };

    const handleAuxDeletar = (casoId) => {
        deletarCaso(casoId);
        setVisible(false);
    };

    const handleDeletar = (casoId) => {
        setDialogText({
            title: 'Quer excluir esse caso?',
            text: 'Essa ação não pode ser desfeita.',
            action: [
                {
                    name: 'Sim',
                    func: () => handleAuxDeletar(casoId),
                },
                {
                    name: "Não",
                    func: '',
                }
            ]
        })
        handleVisibleDialog();
    };

    useEffect(() => {
        todosCasos();
    }, []);

    if (dimensions.width > dimensions.height) {
        return (
            <div style={styles.backgroundLandscape}>
                <h1 style={{color: getColourElement('text')}}>POR FAVOR USAR O CELULAR EM PÉ</h1>
            </div>
        );
    }

    return (
        <div style={styles.background}>
            <MenuOpcoes stylesBotao={styles.botaoMenu}/>
            <div style={styles.container}>
                <Botao variant="contained" style={[styles.botaoTop, {backgroundColor: getColourElement('button')}]} onClick={handleNovoCaso}>
                    Novo Caso de Estudo
                </Botao>
                <div style={styles.separator}></div>
                {casos.map((caso, index) => {
                    return (
                    <div key={index} style={styles.containerCaso}>
                        <Botao style={[styles.botaoBottom, {backgroundColor: getColourElement('button')}]} onClick={() => handleCarregarCaso(caso)}> 
                            {caso.caseName}
                        </Botao>
                        <Botao style={styles.botaoDeletar} onClick={() => handleDeletar(caso.id)}>
                            <DeleteOutlinedIcon />
                        </Botao>
                    </div>); 
                })}
            </div>
            <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={dialogText.title} DialogTexto={dialogText.text} DialogAction={dialogText.action}/>
        </div>
    );
}