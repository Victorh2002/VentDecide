import { useState, useContext } from 'react'
import axios from 'axios';
import Botao from '../components/Botao';
import InputTexto from '../components/InputTexto';
import logo from '../assets/logoventdecide.png'
import { DarkThemeContext } from '../contexts/DarkThemeContext';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router';

export const HomeScreen = () => {
    const [token, setToken] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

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

    const handleLogin = async () => {
        const response = await login(email.trim(), password);
        if (response) {
            navigate("/menu", { replace: true });
        } else {
            alert("Credenciais inválidas. Tente novamente.");
        }
    };

    const handleCadastro = () => {
        navigate("/cadastro");
    };

    const casos = async () => {
        try {
            const response = await axios.get(`https://api.ventdecide.com.br/api/caseStudy/todos`);
    
            console.log(response);
        } catch (error) {
            throw error;
        }
    }

    return (
        <div style={styles.container}>
            <img src={logo} style={styles.imagemLogo}/>
            <InputTexto id='email' variant='outlined' label='Email' value={email} style={styles.inputTexto} placeholder="Digite o Email" onChange={e => setEmail(e.target.value)}/>
            <br></br>
            <InputTexto id='password' type={"password"} variant='outlined' label='Password' value={password} style={styles.inputTexto} placeholder="Digite a Senha" onChange={e => setPassword(e.target.value)}/>
            <br></br>
            <div style={styles.containerBotoes}>
                <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('loginButton')}]} onClick={() => handleLogin()}>
                    Entrar
                </Botao>
                <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleCadastro()}>
                    Cadastro
                </Botao>
            </div>
            <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('background'), color: getColourElement('text'), boxShadow: 'none', textDecoration: 'underline'}]} onClick={() => logout()}>
                Debug: Logout
            </Botao>
        </div>
    )
};
