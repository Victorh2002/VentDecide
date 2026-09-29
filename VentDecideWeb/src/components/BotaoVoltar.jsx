import { useContext, useState } from 'react';
import { Dialog, DialogTitle, DialogActions, DialogContent, DialogContentText } from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import { useNavigate } from 'react-router';
import Botao from './Botao';
import { DarkThemeContext } from '../contexts/DarkThemeContext';

export const BotaoVoltar = ({styles, stylesBotao, alternativo}) => {
    const { getColourElement } = useContext(DarkThemeContext);

    const [visible, setVisible] = useState(false);
    
    const navigate = useNavigate();

    const style = {
        /** @type {import('react').CSSProperties} */
        dialog: {
            ...styles,
            /** @type {import('react').CSSProperties} */
            '.MuiPaper-root': {
                backgroundColor: getColourElement("background")
            },
        }
    };

    const handleVisibleDialog = () => {
        setVisible(!visible);
    };

    const handleVoltar = () => {
        handleVisibleDialog();
        navigate(-1);
    };

    return (
        <>
            <Botao onClick={alternativo ? () => navigate(-1) : handleVisibleDialog} style={stylesBotao}>
                <NavigateBeforeIcon/>
            </Botao>
            <Dialog
                open={visible}
                onClose={handleVisibleDialog}
                sx={style.dialog}
            >
                <DialogTitle sx={{color: getColourElement('text')}}>
                    Deseja retornar para a última página?
                </DialogTitle>
                <DialogContent>
                    <DialogContentText sx={{color: getColourElement('text')}}>
                        Os dados serão perdidos. Deseja prosseguir?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Botao onClick={handleVoltar} style={{textTransform: 'none', fontSize: 16, color: getColourElement('button')}}>
                        Sim
                    </Botao>
                    <Botao onClick={handleVisibleDialog} style={{textTransform: 'none', fontSize: 16, color: getColourElement('button')}}>
                        Não
                    </Botao>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default BotaoVoltar;