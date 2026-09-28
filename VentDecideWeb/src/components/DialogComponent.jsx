import { useContext } from 'react';
import { Dialog, DialogTitle, DialogActions, DialogContent, DialogContentText } from '@mui/material';
import Botao from './Botao';
import { DarkThemeContext } from '../contexts/DarkThemeContext';

export const DialogComponent = ({styles, stylesBotao, visible, onClose, DialogTitulo, DialogTexto, DialogAction}) => {
    const { getColourElement } = useContext(DarkThemeContext);

    const style = {
        /** @type {import('react').CSSProperties} */
        dialog: {
            ...styles,
            /** @type {import('react').CSSProperties} */
            '.MuiPaper-root': {
                backgroundColor: getColourElement("background")
            },
            whiteSpace: 'pre-line',
        }
    };

    return (
        <>
            <Dialog
                open={visible}
                onClose={onClose}
                sx={style.dialog}
            >
                <DialogTitle sx={{color: getColourElement('text')}}>
                    {DialogTitulo}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText sx={{color: getColourElement('text')}}>
                        {DialogTexto}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    {!DialogAction ? 
                        <Botao onClick={onClose} style={{textTransform: 'none', fontSize: 16, color: getColourElement('button')}}>
                            Ok
                        </Botao>
                    :
                        DialogAction.map((action, index) => (
                            <Botao key={index} onClick={action.func === '' || !action.func ? onClose : action.func} style={{textTransform: 'none', fontSize: 16, color: getColourElement('button')}}>
                                {action.name}
                            </Botao>
                        ))
                    }
                    {/* <Botao onClick={DialogAction === '' || !DialogAction ? onClose : DialogAction} style={{textTransform: 'none', fontSize: 16, color: getColourElement('button')}}>
                        Ok
                    </Botao> */}
                </DialogActions>
            </Dialog>
        </>
    );
};

export default DialogComponent;