import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { MenuItem } from '@mui/material';
import Botao from '../components/Botao';
import BotaoVoltar from '../components/BotaoVoltar';
import InputTexto from '../components/InputTexto';
import { authService } from '../services/authService'
import { DarkThemeContext } from '../contexts/DarkThemeContext';
import DialogComponent from '../components/DialogComponent';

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

    const initialErrorState = {
        name: null,
        email: null,
        role: null,
        professionalId: null,
        institution: null,
        gender: null,
        password: null,
        confirmPassword: null,
    }

    const [visible, setVisible] = useState(false);
    const [errors, setErrors] = useState(initialErrorState);
    const [dialogText, setDialogText] = useState({
        title: '',
        text: '',
        action: ''
    });

    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const [dimensions, setDimensions] = useState({
        height: window.innerHeight,
        width: window.innerWidth,
    });

    const navigate = useNavigate();

    const corPlaceholderSelect = (selectState, selectStateName) => {
        if (selectState === "selecione" && !errors[selectStateName]) {
            return getColourElement('placeholder');
        } else if (selectState === "selecione" && errors[selectStateName]) {
            return '#d32f2f'
        } else {
            return getColourElement('inputText');
        }
    };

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
            marginTop: 30,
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
                    color: corPlaceholderSelect(role, 'role')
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
            marginTop: 30,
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
                    color: corPlaceholderSelect(gender, 'gender')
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
            marginTop: 30,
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
        /** @type {import('react').CSSProperties} */
        dialog: {
            /** @type {import('react').CSSProperties} */
            '.MuiPaper-root': {
                backgroundColor: getColourElement("background")
            },
        }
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

    const handleCadastro = async () => {
        const dadosCadastro = {
            name: name.trim(),
            email: email.trim(),
            role: role,
            professionalId: professionalId.trim(),
            institution: institution.trim(),
            gender: gender,
            password: password,
            confirmPassword: confirmPassword
        };

        setErrors(initialErrorState);

        let errorsAux = initialErrorState;
        let temErro = false;

        for (const dado in dadosCadastro) {
            if (!dadosCadastro[dado]) {
                errorsAux[dado] = true;
                temErro = true;
            } else if (dadosCadastro[dado] === 'selecione' && (dado === 'gender' || dado === 'role')) {
                errorsAux[dado] = true;
                temErro = true;
            }
        }

        setErrors(errorsAux)

        if (temErro) {
            handleVisibleDialog();
            setDialogText({
                title: 'Erro',
                text: 'Tem um ou mais campos em branco, preencha todos para fazer o cadastro',
                action: ''
            })
            return;
        }

        if (password !== confirmPassword) {
            handleVisibleDialog();
            setDialogText({
                title: 'Erro',
                text: 'Senhas não coincidem, tente novamente',
                action: ''
            })
            return;
        }

        const dadosCadastroLimpo = {
            name: dadosCadastro.name,
            email: dadosCadastro.email,
            role: dadosCadastro.role,
            professionalId: dadosCadastro.professionalId,
            institution: dadosCadastro.institution,
            gender: dadosCadastro.gender,
            password: dadosCadastro.password,
        }

        try {
            await authService.cadastrar(dadosCadastroLimpo);
            setDialogText({
                title: 'Sucesso!',
                text: 'Cadastro realizado com sucesso. Agora você pode fazer o login.',
                action: [{
                    name: 'Ok',
                    func: () => navigate(-1)
                }]
            })
            handleVisibleDialog();
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Não foi possível realizar o cadastro. Tente novamente.";
            handleVisibleDialog();
            setDialogText({
                title: 'Erro no Cadastro',
                text: errorMessage
            })
        }
    };

    return (
        <div style={styles.background}>
            <BotaoVoltar stylesBotao={styles.botaoVoltar}/>
            <div style={styles.container}>
                <h1 style={styles.title}>Cadastro</h1>
                <InputTexto error={errors.name ? true : false} helperText={errors.name ? "Campo obrigatório" : ''} label="Nome" placeholder="Digite o Nome Completo" style={styles.inputTexto} value={name} onChange={event => setName(event.target.value)}/>
                <InputTexto error={errors.email ? true : false} helperText={errors.email ? "Campo obrigatório" : ''} label="Email" placeholder="Digite o Email" style={styles.inputTexto} value={email} onChange={event => setEmail(event.target.value)}/>
                <InputTexto 
                    id="select" 
                    label="Gênero"
                    error={errors.gender ? true : false} 
                    helperText={errors.gender ? "Campo obrigatório" : ''} 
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
                    error={errors.role ? true : false} 
                    helperText={errors.role ? "Campo obrigatório" : ''}  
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
                <InputTexto error={errors.professionalId ? true : false} helperText={errors.professionalId ? "Campo obrigatório" : ''} label="Registro Professional" placeholder="Digite o Código" style={styles.inputTexto} value={professionalId} onChange={event => setProfessionalId(event.target.value)}/>
                <InputTexto error={errors.institution ? true : false} helperText={errors.institution ? "Campo obrigatório" : ''} label="Instituição" placeholder="Digite o Nome da Instituição" style={styles.inputTexto} value={institution} onChange={event => setInstitution(event.target.value)}/>
                <InputTexto error={errors.password ? true : false} helperText={errors.password ? "Campo obrigatório" : ''} label="Senha" type={"password"} placeholder="Digite a Senha" style={styles.inputTexto} value={password} onChange={event => setPassword(event.target.value)}/>
                <InputTexto error={errors.confirmPassword ? true : false} helperText={errors.confirmPassword ? "Campo obrigatório" : ''} label="Confirmar Senha" type={"password"} placeholder="Digite novamente a Senha" style={styles.inputTexto} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)}/>
                <div style={styles.containerBotao}>
                    <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={handleCadastro}> Cadastrar-se </Botao>
                </div>
            </div>
            <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={dialogText.title} DialogTexto={dialogText.text} DialogAction={dialogText.action}/>
        </div>
    );
};