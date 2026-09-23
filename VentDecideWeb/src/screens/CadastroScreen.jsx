import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { MenuItem } from '@mui/material';
import Botao from '../components/Botao';
import BotaoVoltar from '../components/BotaoVoltar';
import InputTexto from '../components/InputTexto';
import { authService } from '../services/authService'
import { DarkThemeContext } from '../contexts/DarkThemeContext';

export const CadastroScreen = ({}) => {
    const { getColourElement } = useContext(DarkThemeContext);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('selecione');
    const [professionalId, setProfessionalId] = useState('');
    const [institution, setInstitution] = useState('');
    const [gender, setGender] = useState('selecione');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [visible, setVisible] = useState(false);

    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const [dimensions, setDimensions] = useState({
        height: window.innerHeight,
        width: window.innerWidth,
    });

    const navigate = useNavigate();

    const styles = {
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
        background: {
            height: '100vh',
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
        /** @type {import('react').CSSProperties} */
        inputSelectRole: {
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
                '& div': {
                    backgroundColor: getColourElement('input'),     //Classe do Conteúdo do Input (no caso com o select é refenrente a um div)
                    color: role === "selecione" ? getColourElement('placeholder') : getColourElement('inputText')
                },
                /** @type {import('react').CSSProperties} */
                '& svg': {
                    color: getColourElement('inputText')
                },
            },
            /** @type {import('react').CSSProperties} */
            '.MuiInputLabel-root': {
                color: getColourElement('placeholder'),             //Classe do label não focado
                /** @type {import('react').CSSProperties} */
                '&.Mui-focused': {
                    color: getColourElement('outlineInput')
                },
            },
            /** @type {import('react').CSSProperties} */
            '.MuiTextField-select': {
                color: 'red',
            },
            marginTop: 20,
            width: '80%'
        },
        /** @type {import('react').CSSProperties} */
        inputSelectGender: {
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
                '& div': {
                    backgroundColor: getColourElement('input'),     //Classe do Conteúdo do Input (no caso com o select é refenrente a um div)
                    color: gender === "selecione" ? getColourElement('placeholder') : getColourElement('inputText')
                },
                /** @type {import('react').CSSProperties} */
                '& svg': {
                    color: getColourElement('inputText')
                },
            },
            /** @type {import('react').CSSProperties} */
            '.MuiInputLabel-root': {
                color: getColourElement('placeholder'),             //Classe do label não focado
                /** @type {import('react').CSSProperties} */
                '&.Mui-focused': {
                    color: getColourElement('outlineInput')
                },
            },
            /** @type {import('react').CSSProperties} */
            '.MuiTextField-select': {
                color: 'red',
            },
            marginTop: 20,
            width: '80%'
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
    };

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

    const handleVisibleDialog = () => {
        setVisible(!visible);
    };

    const handleVoltar = () => {
        handleVisibleDialog();
        navigate(-1);
    };

    // const handleCadastro = async () => {
    //     if (password !== confirmPassword) {
    //         Alert.alert("Erro", "As senhas não coincidem.");
    //         return;
    //     }

    //     const dadosCadastro = {
    //         name: name.trim(),
    //         email: email.trim(),
    //         role,
    //         professionalId: professionalId.trim(),
    //         institution: institution.trim(),
    //         gender,
    //         password,
    //     };

    //     if (!dadosCadastro.name || !dadosCadastro.email || !dadosCadastro.role || !dadosCadastro.professionalId || !dadosCadastro.institution || !dadosCadastro.gender || !dadosCadastro.password) {
    //         Alert.alert("Erro", "Tem um ou mais campos em branco, preencha todos para fazer o cadastro");
    //         return;
    //     }

    //     try {
    //         await authService.cadastrar(dadosCadastro);
    //         Alert.alert("Sucesso!", "Cadastro realizado com sucesso. Agora você pode fazer o login.");
    //         navigation.goBack();
    //     } catch (error) {
    //         const errorMessage = error.response?.data?.error || "Não foi possível realizar o cadastro. Tente novamente.";
    //         Alert.alert("Erro no Cadastro", errorMessage);
    //     }
    // };

    return (
        <div style={styles.background}>
            <BotaoVoltar stylesBotao={styles.botaoVoltar}/>
            <div style={styles.container}>
                <h1 style={styles.title}>Cadastro</h1>
                <InputTexto label="Nome" placeholder="Digite o Nome Completo" style={styles.inputTexto} value={name} onChangeText={setName}/>
                <InputTexto label="Email" placeholder="Digite o Email" style={styles.inputTexto} value={email} onChangeText={setEmail}/>
                <InputTexto 
                    id="select" 
                    label="Gênero" 
                    value={gender} 
                    onChange={event => setGender(event.target.value)} 
                    select 
                    style={styles.inputSelectGender}
                    slotProps={{
                        select: {
                            MenuProps: {
                                sx: {
                                    '.MuiPaper-root': {
                                        backgroundColor: getColourElement('menu'), 
                                        color: getColourElement('text'),
                                    },
                                    '.MuiMenuItem-root': {
                                        '&.Mui-selected': {
                                            backgroundColor: getColourElement('button'),
                                        }
                                    }
                                }
                            }
                        }
                    }}
                >
                    <MenuItem disableRipple value={'selecione'} disabled sx={{display: 'none'}}>Selecione...</MenuItem>
                    <MenuItem disableRipple value={'masculino'}>Masculino</MenuItem>
                    <MenuItem disableRipple value={'feminino'}>Feminino</MenuItem>
                    <MenuItem disableRipple value={'nao-informado'}>Prefiro não informar</MenuItem>
                    <MenuItem disableRipple value={'outro'}>Outro</MenuItem>
                </InputTexto>
                <InputTexto 
                    id="select" 
                    label="Função/Cargo" 
                    value={role} 
                    onChange={event => setRole(event.target.value)} 
                    select 
                    style={styles.inputSelectRole}
                    slotProps={{
                        select: {
                            MenuProps: {
                                sx: {
                                    '.MuiPaper-root': {
                                        backgroundColor: getColourElement('menu'), 
                                        color: getColourElement('text'),
                                    },
                                    '.MuiMenuItem-root': {
                                        '&.Mui-selected': {
                                            backgroundColor: getColourElement('button'),
                                        }
                                    }
                                }
                            },
                        }
                    }}
                >
                    <MenuItem disableRipple value={'selecione'} disabled sx={{display: 'none'}}>Selecione...</MenuItem>
                    <MenuItem disableRipple value={'medico'}>Médico</MenuItem>
                    <MenuItem disableRipple value={'fisioterapeuta'}>Fisioterapeuta</MenuItem>
                    <MenuItem disableRipple value={'enfermagem'}>Enfermagem</MenuItem>
                    <MenuItem disableRipple value={'outro'}>Outro</MenuItem>
                </InputTexto>
                <InputTexto label="Registro Professional" placeholder="Digite o Código" style={styles.inputTexto} value={professionalId} onChangeText={setProfessionalId}/>
                <InputTexto label="Instituição" placeholder="Digite o Nome da Instituição" style={styles.inputTexto} value={institution} onChangeText={setInstitution}/>
                <InputTexto label="Senha" type={"password"} placeholder="Digite a Senha" style={styles.inputTexto} value={password} onChangeText={setPassword}/>
                <InputTexto label="Confirmar Senha" type={"password"} placeholder="Digite novamente a Senha" style={styles.inputTexto} value={confirmPassword} onChangeText={setConfirmPassword}/>
                <div style={styles.containerBotao}>
                    <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onPress={() => console.log("PORRA")}> Cadastrar-se </Botao>
                </div>
            </div>
        </div>
    );
};