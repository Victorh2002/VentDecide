import { useState, useContext } from 'react';
import { useLoaderData } from "react-router";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import InputAdornment from '@mui/material/InputAdornment';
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
    }

    const [visible, setVisible] = useState(false);
    const [visiblePassword, setVisiblePassword] = useState(false);
    const [errors, setErrors] = useState(initialErrorState);
    const [passwordHelpertext, setPasswordHelpertext] = useState("Campo Obrigatório")
    const [dialogText, setDialogText] = useState({
        title: '',
        text: '',
        action: ''
    });

    const [passwordRequisits, setPasswordRequisits] = useState({
        upperCase: false,
        lowerCase: false,
        number: false,
        symbol: false
    })

    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const [dimensions, setDimensions] = useState({
        height: window.innerHeight,
        width: window.innerWidth,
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
        /** @type {import('react').CSSProperties} */
        text: {
            fontSize: 16,
            marginTop: 30,
            marginBottom: 0,
            color: getColourElement('text')
        },
        /** @type {import('react').CSSProperties} */
        textRequisitosSenha: {
            fontSize: 16,
            marginBottom: 0,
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
                    color: getColourElement('inputText')            //Classe do Conteúdo do Input
                },
                backgroundColor: getColourElement('input'),
                paddingRight: 0
            },
            /** @type {import('react').CSSProperties} */
            'label.Mui-focused': {
                color: getColourElement('outlineInput')             //Classe do label focado
            },
            /** @type {import('react').CSSProperties} */
            'label': {
                color: getColourElement('placeholder')              //Classe do label não focado
            },
            /** @type {import('react').CSSProperties} */
            '.MuiInputAdornment-root': {
                minHeight: '100%',
                backgroundColor: getColourElement('input'),     //Classe do Conteúdo do Input
                /** @type {import('react').CSSProperties} */
                '& button': {
                    color: getColourElement('inputText'),
                    padding: 0
                },
                paddingTop: 16.5,
                paddingBottom: 16.5
            },
            marginTop: 30,
            width: '80%'
        },
    }

    window.addEventListener("resize", () => {
        setDimensions({
            height: window.innerHeight,
            width: window.innerWidth
        })
    });

    if (dimensions.width > dimensions.height) {
        return (
            <div style={styles.backgroundLandscape}>
                <h1 style={{color: getColourElement('text')}}>POR FAVOR USAR O CELULAR EM PÉ</h1>
            </div>
        );
    }

    const handleVisiblePassword = () => {
        setVisiblePassword(!visiblePassword);
    };

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event) => {
        event.preventDefault();
    };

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

    const handleResetPassoword = async () => {
        const dadosResetPassoword = {
            password: password,
            confirmPassword: confirmPassword
        };

        setPasswordHelpertext("Campo Obrigatório");
        setErrors(initialErrorState);

        let errorsAux = initialErrorState;
        let temErro = false;

        for (const dado in dadosResetPassoword) {
            if (!dadosResetPassoword[dado]) {
                errorsAux[dado] = true;
                temErro = true;
            }
        }

        setErrors(errorsAux);

        if (temErro) {
            handleVisibleDialog();
            setDialogText({
                title: 'Erro',
                text: 'Tem um ou mais campos em branco, preencha todos para poder alterar a senha.',
                action: ''
            })
            return;
        }

        if (password !== confirmPassword) {
            setPasswordHelpertext("Senhas não coincidem! Digite novamente para corrigir");
            setErrors({...initialErrorState, password: true, confirmPassword: true});
            handleVisibleDialog();
            setDialogText({
                title: 'Erro',
                text: 'Senhas não coincidem, tente novamente.',
                action: ''
            })
            return;
        }

        let weakPassword = false;

        if (password.length < 8) {
            weakPassword = true;
        }
        
        for (const requisit in passwordRequisits) {
            if (passwordRequisits[requisit] === false) {
                weakPassword = true;
            }
        }

        if (weakPassword) {
            setPasswordHelpertext("Senha fraca, atenda aos requisitos pedidos");
            setErrors({...initialErrorState, password: true, confirmPassword: true});
            handleVisibleDialog();
            setDialogText({
                title: 'Erro',
                text: 'Senha fraca, a senha deve ter 8 caracteres, uma letra maiúscula, uma letra minúscula, um número e um símbolo.',
                action: ''
            })
            return;
        }

        const dadosResetPasswordLimpo = {
            password: dadosResetPassoword.password,
            token: data.token
        }

        try {
            await authService.resetPassword(dadosResetPasswordLimpo);
            setDialogText({
                title: 'Sucesso!',
                text: 'Senha atualizada com sucesso. Agora você pode fazer o login.',
                action: [{
                    name: 'Ok',
                    func: () => navigate('/', { replace: true })
                }]
            })
            handleVisibleDialog();
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Não foi possível alterar a senha. Tente novamente.";
            handleVisibleDialog();
            setDialogText({
                title: 'Erro no Cadastro',
                text: errorMessage
            })
        }
    };

    const handlePassword = (newPassword) => {
        setPassword(newPassword);
        const regex = {
            upperCase: /[A-Z]/,
            lowerCase: /[a-z]/,
            number: /[0-9]/,
            symbol: /[^A-Za-z0-9\u0020]/
        }

        let matched = {
            upperCase: false,
            lowerCase: false,
            number: false,
            symbol: false
        }

        if (newPassword.match(regex.upperCase)) {
            matched.upperCase = true;
        }

        if (newPassword.match(regex.lowerCase)) {
            matched.lowerCase = true;
        }

        if (newPassword.match(regex.number)) {
            matched.number = true;
        }

        if (newPassword.match(regex.symbol)) {
            matched.symbol = true;
        }

        if (!newPassword.match(regex.upperCase)) {
            matched.upperCase = false;
        }

        if (!newPassword.match(regex.lowerCase)) {
            matched.lowerCase = false;
        }

        if (!newPassword.match(regex.number)) {
            matched.number = false;
        }

        if (!newPassword.match(regex.symbol)) {
            matched.symbol = false;
        }

        setPasswordRequisits(matched);
    };

    return (
        <div style={styles.background}>
            <div style={styles.container}>
                <h1 style={styles.title}>Redefinir Senha</h1>
                <InputTexto 
                    error={errors.password ? true : false} 
                    helperText={errors.password ? passwordHelpertext : ''}
                    label="Senha" 
                    type={ visiblePassword ? "text" : "password" }  
                    placeholder="Digite a Senha" 
                    style={styles.inputTexto} 
                    value={password} 
                    onChange={event => handlePassword(event.target.value)}
                    slotProps={{
                        input: {
                            endAdornment: 
                                <InputAdornment>
                                    <Botao 
                                        disableRipple={true} 
                                        onClick={handleVisiblePassword}
                                        onMouseDown={handleMouseDownPassword}
                                        onMouseUp={handleMouseUpPassword}
                                    >
                                        { visiblePassword ? <Visibility /> : <VisibilityOff /> }
                                    </Botao>
                                </InputAdornment>,
                        },
                    }}
                />
                <p style={styles.text}>A senha precisa ter:</p>
                <p style={{...styles.textRequisitosSenha, color: password.length >= 8 ? 'green': 'red'}}>• 8 caracteres</p>
                <p style={{...styles.textRequisitosSenha, color: passwordRequisits.upperCase ? 'green': 'red'}}>• Uma letra maiúscula</p>
                <p style={{...styles.textRequisitosSenha, color: passwordRequisits.lowerCase ? 'green': 'red'}}>• Uma letra minúscula</p>
                <p style={{...styles.textRequisitosSenha, color: passwordRequisits.number ? 'green': 'red'}}>• Um número</p>
                <p style={{...styles.textRequisitosSenha, color: passwordRequisits.symbol ? 'green': 'red'}}>• Um símbolo (Exemplo: *, -, _)</p>
                <InputTexto 
                    error={errors.confirmPassword ? true : false} 
                    helperText={errors.confirmPassword ? passwordHelpertext : ''} 
                    label="Confirmar Senha" 
                    type={ visiblePassword ? "text" : "password" }  
                    placeholder="Digite novamente a Senha" 
                    style={styles.inputTexto} 
                    value={confirmPassword} 
                    onChange={event => setConfirmPassword(event.target.value)}
                    slotProps={{
                        input: {
                            endAdornment: 
                                <InputAdornment>
                                    <Botao 
                                        disableRipple={true} 
                                        onClick={handleVisiblePassword}
                                        onMouseDown={handleMouseDownPassword}
                                        onMouseUp={handleMouseUpPassword}
                                    >
                                        { visiblePassword ? <Visibility /> : <VisibilityOff /> }
                                    </Botao>
                                </InputAdornment>,
                        },
                    }}
                />
                <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleResetPassoword()}> Alterar Senha </Botao>
                <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={dialogText.title} DialogTexto={dialogText.text} DialogAction={dialogText.action}/>
            </div>
        </div>
    );
};