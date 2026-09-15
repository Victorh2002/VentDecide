import { useState, useContext } from 'react'
import axios from 'axios';
import Botao from '../components/Botao';
import InputTexto from '../components/InputTexto';
import logo from '../assets/logoventdecide.png'
import { DarkThemeContext } from '../contexts/DarkThemeContext';
import { red } from '@mui/material/colors';

const HomeScreen = () => {
    const [token, setToken] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { getColourElement, changeMode } = useContext(DarkThemeContext);

    const styles = {
        /**@type {import('react').CSSProperties} */
        botao: {
            borderRadius: 4,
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
            marginTop: 10,
            width: '70%'
        },
        /** @type {import('react').CSSProperties} */
        container: {
            display: 'flex',
            height: '100%',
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
    }

    const login = async () => {
        try {
            const response = await axios.post(`https://api.ventdecide.com.br/api/user/login`, { email, password });
            
            const newToken = response.data.token;
            setToken(newToken);
            localStorage.setItem('userToken', newToken);
        } catch (error) {
            throw error;
        }
    }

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
            <InputTexto id='password' variant='outlined' label='Password' value={password} style={styles.inputTexto} placeholder="Digite a Senha" onChange={e => setPassword(e.target.value)}/>
            <br></br>
            <div style={styles.containerBotoes}>
                <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => console.log(styles)}>
                    Login
                </Botao>
                <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('cadastroButton')}]} onClick={() => console.log(styles)}>
                    Cadastro
                </Botao>
            </div>
            <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('background'), color: getColourElement('text'), boxShadow: 'none', textDecoration: 'underline'}]} onClick={() => changeMode()}>
                Debug: DarkMode
            </Botao>
        </div>
    )
};

export default HomeScreen;
