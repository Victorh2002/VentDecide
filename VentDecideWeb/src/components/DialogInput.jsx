import { useContext, useState } from 'react';
import { Dialog, DialogTitle, DialogActions, DialogContent, DialogContentText } from '@mui/material';
import InputTexto from '../components/InputTexto';
import Botao from './Botao';
import { DarkThemeContext } from '../contexts/DarkThemeContext';

export const DialogInput = ({styles, stylesBotao, visible, onClose, DialogTitulo, DialogInputLabel, DialogInputPlaceholder, DialogInputValue, DialogOnChange, DialogAction}) => {
    const { getColourElement } = useContext(DarkThemeContext);

    const style = {
        /** @type {import('react').CSSProperties} */
        dialog: {
            ...styles,
            /** @type {import('react').CSSProperties} */
            '.MuiPaper-root': {
                backgroundColor: getColourElement("background")
            },
        },
        /** @type {import('react').CSSProperties} */
        inputTexto: {
            /** @type {import('react').CSSProperties} */
            '.MuiOutlinedInput-root': {                             //Classe do elemento raiz do Input
                /** @type {import('react').CSSProperties} */
                '&.Mui-focused fieldset': {
                    borderColor: getColourElement('outlineInput')   //Classe do Input focado
                },
                /** @type {import('react').CSSProperties} */
                '& fieldset': {
                    borderColor: getColourElement('placeholder'),   //Classe do Input não focado
                },
                /** @type {import('react').CSSProperties} */
                '& input': {
                    backgroundColor: getColourElement('input'),     //Classe do Conteúdo do Input
                    color: getColourElement('inputText')
                }
            },
            /** @type {import('react').CSSProperties} */
            'label.Mui-focused': {
                color: getColourElement('outlineInput')             //Classe do label focado
            },
            /** @type {import('react').CSSProperties} */
            'label': {
                color: getColourElement('placeholder')              //Classe do label não focado
            },
            marginTop: 20,
            width: '100%'
        },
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
                    <InputTexto label={DialogInputLabel} placeholder={DialogInputPlaceholder} style={style.inputTexto} value={DialogInputValue} onChange={(event) => DialogOnChange(event.target.value)}/>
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
                </DialogActions>
            </Dialog>
        </>
    );
};

export default DialogInput;