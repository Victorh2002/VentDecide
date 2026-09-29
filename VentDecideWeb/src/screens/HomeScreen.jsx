import { useState, useContext } from 'react';
import Botao from '../components/Botao';
import InputTexto from '../components/InputTexto';
import logo from '../assets/logoventdecide.png'
import { DarkThemeContext } from '../contexts/DarkThemeContext';
import AuthContext from '../contexts/AuthContext.js';
import { useNavigate } from 'react-router';
import { authService } from '../services/authService';
import DialogComponent from '../components/DialogComponent';
import DialogInput from '../components/DialogInput';

export const HomeScreen = () => {
    const [token, setToken] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const initialErrorState = {
        email: null,
        password: null
    }

    const [errors, setErrors] = useState(initialErrorState);
    const [errorText, setErrorText] = useState({
        title: '',
        text: ''
    });
    const [visible, setVisible] = useState(false);
    const [visibleResetPassword, setVisibleResetPassword] = useState(false);

    const [pdf, setPdf] = useState('');

    const { getColourElement, changeMode } = useContext(DarkThemeContext);
    const { login, logout } = useContext(AuthContext);

    const navigate = useNavigate();

    const styles = {
        /**@type {import('react').CSSProperties} */
        botao: {
            borderRadius: 1,
            margin: '0 auto',
            marginTop: 10,
            // '&:hover': {
            //     backgroundColor: '#2b4bb3'
            // },
            textTransform: 'none',
            width: '48%',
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
            marginTop: 15,
            width: '70%'
        },
        /** @type {import('react').CSSProperties} */
        container: {
            display: 'flex',
            height: '100vh',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: getColourElement('background')
        },
        /** @type {import('react').CSSProperties} */
        containerBotoes: {
            display: 'flex',
            width: '80%'
        },
        /** @type {import('react').CSSProperties} */
        imagemLogo: {
            width: 200,
            height: 200,
            marginTop: 20,
            marginBottom: 20
        }       
    };

    const handleVisibleDialog = () => {
        setVisible(!visible);
    };

    const handleVisibleDialogResetPassword = () => {
        setVisibleResetPassword(!visibleResetPassword);
    };

    const handleLogin = async () => {
        setErrors(initialErrorState);
        try {
            const response = await login(email.trim(), password);
            if (response) {
            navigate("/menu", { replace: true });
        }
        } catch (error) {
            setErrors({
                email: true,
                password: true
            });
            setErrorText({
                title: 'Erro',
                text: 'Credenciais inválidas. Tente novamente.'
            });
            handleVisibleDialog();
        }
    };

    const handleForgotPassword = async () => {
        if (email === '') {
            setErrorText({
                title: 'Erro',
                text: 'Email vazio. Tente novamente.'
            });
            handleVisibleDialog();
            return;
        }

        try {
            await authService.forgotPassword(email);
            setErrorText({
                title: 'Email Enviado',
                text: `Email enviado para ${email} com o link para realizar a alteração da senha!`
            });
            handleVisibleDialog();
            handleVisibleDialogResetPassword();
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Não foi possível enviar o link de restauração da senha. Tente novamente.";
            setErrorText({
                title: 'Erro ao enviar o link de restauração de senha',
                text: errorMessage
            });
            handleVisibleDialog();
        }
    };

    const handleCadastro = () => {
        navigate("/cadastro");
    };

    return (
        <div style={styles.container}>
            <img src={logo} style={styles.imagemLogo}/>
            <InputTexto id='email' error={errors.email ? true : false} helperText={errors.email ? "Verifique o email digitado" : ''} variant='outlined' label='Email' value={email} style={styles.inputTexto} placeholder="Digite o Email" onChange={e => setEmail(e.target.value)}/>
            <br></br>
            <InputTexto id='password' error={errors.password ? true : false} helperText={errors.password ? "Verifique a senha digitada" : ''} type={"password"} variant='outlined' label='Password' value={password} style={styles.inputTexto} placeholder="Digite a Senha" onChange={e => setPassword(e.target.value)}/>
            <br></br>
            <div style={styles.containerBotoes}>
                <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('loginButton')}]} onClick={() => handleLogin()}>
                    Entrar
                </Botao>
                <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleCadastro()}>
                    Cadastro
                </Botao>
            </div>
            <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('background'), color: getColourElement('text'), boxShadow: 'none', textDecoration: 'underline'}]} onClick={() => handleVisibleDialogResetPassword()}>
                Esqueci a senha
            </Botao>
            <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={errorText.title} DialogTexto={errorText.text}/>
            <DialogInput 
                visible={visibleResetPassword} 
                onClose={handleVisibleDialogResetPassword} 
                DialogTitulo={'Digite seu Email para enviar um link de recuperação de senha.'} 
                DialogInputLabel={'Email'} 
                DialogInputPlaceholder={'Digite seu Email'}
                DialogInputValue={email}
                DialogOnChange={setEmail}
                DialogAction={[
                    {
                        name: 'Enviar',
                        func: handleForgotPassword
                    },
                    {
                        name: 'Cancelar',
                        func: ''
                    },
                ]}
            />
        </div>
    )
};
