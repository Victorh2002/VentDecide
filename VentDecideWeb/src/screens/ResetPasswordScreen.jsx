import { useState, useContext } from 'react';
import { useLoaderData } from "react-router";
import Botao from '../components/Botao';
import InputTexto from '../components/InputTexto';
import DialogComponent from '../components/DialogComponent';
import { authService } from '../services/authService'
import { useNavigate } from 'react-router';
import { DarkThemeContext } from '../contexts/DarkThemeContext';

export const ResetPasswordScreen = ({}) => {
    let data = useLoaderData();

    const navigate = useNavigate(); 

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const initialErrorState = {
        password: null,
        confirmPassword: null,
        text: ''
    }

    const [visible, setVisible] = useState(false);
    const [errors, setErrors] = useState(initialErrorState);
    const [dialogText, setDialogText] = useState({
        title: '',
        text: '',
        action: ''
    });

    const { getColourElement } = useContext(DarkThemeContext);

    const styles = {
        /** @type {import('react').CSSProperties} */
        background: {
            minHeight: '100vh',
            height: 'fit-content',
            backgroundColor: getColourElement('background')
        },
        /** @type {import('react').CSSProperties} */
        container: {
            marginLeft: 30,
            marginRight: 30,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: getColourElement('background')
        },
        /** @type {import('react').CSSProperties} */
        title: {
            fontSize: 28,
            fontWeight: "bold",
            marginBottom: 0,
            marginTop: 90,
            color: getColourElement('text')
        },
        /**@type {import('react').CSSProperties} */
        botao: {
            borderRadius: 1,
            margin: '0 auto',
            marginTop: 20,
            marginBottom: 10,
            // '&:hover': {
            //     backgroundColor: '#2b4bb3'
            // },
            textTransform: 'none',
            width: '100%',
            color: "white",
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                color: getColourElement('ripple')                   //Classe do efeito "ripple" do botão
            }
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
            width: '80%'
        },
    }

    const handleVisibleDialog = () => {
        setVisible(!visible);
    };

    // const handleResetPassoword = async () => {
    //     if (password === '' || confirmPassword === '') {
    //         Alert.alert("Erro", "As senhas não podem ser vazias!");
    //         return;
    //     }

    //     if (password !== confirmPassword) {
    //         Alert.alert("Erro", "As senhas não coincidem!");
    //         return;
    //     }

    //     const dadosResetPassword = {
    //         password,
    //         token
    //     };

    //     try {
    //         await authService.resetPassword(dadosResetPassword);
    //         Alert.alert(
    //             "Sucesso!", 
    //             "Senha alterada com sucesso. Agora você pode fazer o login.",
    //             [
    //                 {
    //                     text: "OK",
    //                     onPress: () => navigation.reset({
    //                         index: 0,
    //                         routes: [{ name: 'Home' }],
    //                     })
    //                 }
    //             ]
    //         );
    //     } catch (error) {
    //         const errorMessage = error.response?.data?.error || "Não foi possível alterar a senha. Tente novamente.";
    //         Alert.alert("Erro ao alterar a senha", errorMessage);
    //     }
    // };

    return (
        <div style={styles.background}>
            <div style={styles.container}>
                <h1 style={styles.title}>Redefinir Senha</h1>
                {/* <InputSenha label="Senha" placeholder="Digite a Senha" style={[styles.input, { backgroundColor: getColourElement('input') }]} value={password} onChangeText={setPassword}/>
                <InputSenha label="Confirmar Senha" placeholder="Digite novamente a Senha" style={[styles.input, { backgroundColor: getColourElement('input') }]} value={confirmPassword} onChangeText={setConfirmPassword}/> */}
                <InputTexto error={errors.password ? true : false} helperText={errors.password ? "Campo obrigatório" : ''} label="Senha" type={"password"} placeholder="Digite a Senha" style={styles.inputTexto} value={password} onChange={event => setPassword(event.target.value)}/>
                <InputTexto error={errors.confirmPassword ? true : false} helperText={errors.confirmPassword ? "Campo obrigatório" : ''} label="Confirmar Senha" type={"password"} placeholder="Digite novamente a Senha" style={styles.inputTexto} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)}/>
                <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => console.log(data)}> Alterar Senha </Botao>
                <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={dialogText.title} DialogTexto={dialogText.text} DialogAction={dialogText.action}/>
            </div>
        </div>
    );
};