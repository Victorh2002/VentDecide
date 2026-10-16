import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { MenuItem } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import InputAdornment from '@mui/material/InputAdornment';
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

        setPasswordHelpertext("Campo Obrigatório");
        setErrors(initialErrorState);

        let errorsAux = initialErrorState;
        let temErro = false;

        for (const dado in dadosCadastro) {
            if (dado === "professionalId" || dado === "institution") {
                continue;
            }

            if (!dadosCadastro[dado]) {
                errorsAux[dado] = true;
                temErro = true;
            } else if (dadosCadastro[dado] === 'selecione' && (dado === 'gender' || dado === 'role')) {
                errorsAux[dado] = true;
                temErro = true;
            }
        }

        setErrors(errorsAux);

        if (temErro) {
            console.log(errorsAux)
            handleVisibleDialog();
            setDialogText({
                title: 'Erro',
                text: 'Tem um ou mais campos em branco, preencha todos para fazer o cadastro.',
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
                    label="Profissão"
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
                <InputTexto label="Registro Profissional" placeholder="Digite o Código" style={styles.inputTexto} value={professionalId} onChange={event => setProfessionalId(event.target.value)}/>
                <InputTexto label="Instituição" placeholder="Digite o Nome da Instituição" style={styles.inputTexto} value={institution} onChange={event => setInstitution(event.target.value)}/>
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
                <div style={styles.containerBotao}>
                    <Botao variant="contained" style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={handleCadastro}> Cadastrar-se </Botao>
                </div>
            </div>
            <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={dialogText.title} DialogTexto={dialogText.text} DialogAction={dialogText.action}/>
        </div>
    );
};