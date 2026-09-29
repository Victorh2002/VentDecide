import { useState, useContext, useEffect } from 'react';
import { FormControlLabel, RadioGroup, Radio, Checkbox } from '@mui/material';
import InputTexto from '../../components/InputTexto'
import MenuOpcoes from '../../components/MenuOpcoes';
import BotaoVoltar from '../../components/BotaoVoltar';
import Botao from '../../components/Botao';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import DialogComponent from '../../components/DialogComponent';
import { CasoContext } from '../../contexts/CasoContext';
import { DarkThemeContext } from '../../contexts/DarkThemeContext';
import { useNavigate } from 'react-router';

const MOTIVOS_INTUBACAO = [
    { key: 'Insuficiência respiratória hipoxêmica', label: 'Insuficiência respiratória hipoxêmica' },
    { key: 'Insuficiência respiratória hipercápnica', label: 'Insuficiência respiratória hipercápnica' },
    { key: 'Rebaixamento de consciência', label: 'Rebaixamento de consciência' },
    { key: 'Parada cardiorrespiratória', label: 'Parada cardiorrespiratória' },
    { key: 'Pós-operatório', label: 'Pós-operatório' },
    { key: 'Trauma', label: 'Trauma' },
];

const INFO_MOTIVOS = {
    'Insuficiência respiratória hipoxêmica': 
        '• SARA (Síndrome do Desconforto Respiratório Agudo)\n' +
        '• Pneumonia grave\n' +
        '• Edema Agudo de Pulmão',

    'Insuficiência respiratória hipercápnica': 
        '• DPOC\n' +
        '• Asma grave\n' +
        '• Fraqueza neuromuscular',

    'Rebaixamento de consciência': 
        '• Traumatismo cranioencefálico (TCE)\n' +
        '• Acidente vascular cerebral (AVC)',

    'Parada cardiorrespiratória': 
        '• Pós-PCR',

    'Pós-operatório': 
        '• Cirurgia de grande porte',

    'Trauma': 
        '• Trauma torácico\n' +
        '• Choque hemorrágico',
};

export function FormMotivosIntubacao(){
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const { casoAtual, atualizarDadosCaso } = useContext(CasoContext);
    const { getColourElement } = useContext(DarkThemeContext);

    const [showOutroInput, setShowOutroInput] = useState(false);
    const [auxOutro, setAuxOutro] = useState('');

    const [visible, setVisible] = useState(false);
    const [textInfo, setTextInfo] = useState({
        title: '',
        text: '',
        action: [
            {
                name: '',
                func: ''
            }
        ]
    });

    const [dimensions, setDimensions] = useState({
        height: window.innerHeight,
        width: window.innerWidth,
    });

    const navigate = useNavigate();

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
            marginRight: 30,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
        },
        /** @type {import('react').CSSProperties} */
        botaoMenu: {
            color: getColourElement('iconButton'),
            backgroundColor: getColourElement('iconButtonBackground'),
            width: windowWidth * 0.13,
            height: windowWidth * 0.13,
            minWidth: 0,
            top: 20,
            left: windowWidth - 65,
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
        containerBotao: {
            display: 'flex'
        },
        /**@type {import('react').CSSProperties} */
        botao: {
            borderRadius: 1,
            margin: '0 auto',
            marginTop: 20,
            marginBottom: 15,
            // '&:hover': {
            //     backgroundColor: '#2b4bb3'
            // },
            textTransform: 'none',
            width: '90%',
            color: 'white',
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                color: getColourElement('ripple')                   //Classe do efeito "ripple" do botão
            }
        },
        /** @type {import('react').CSSProperties} */
        botaoInfo: {
            color: getColourElement('icon'),
            width: windowWidth * 0.10,
            height: windowWidth * 0.10,
            minWidth: 0,
            padding: 0,
            borderRadius: 50,
            zIndex: 99,
            /** @type {import('react').CSSProperties} */
            '.MuiTouchRipple-root': {
                width: windowWidth * 0.10,
                height: windowWidth * 0.10,
                color: getColourElement('ripple')
            },
            /** @type {import('react').CSSProperties} */
            '.MuiSvgIcon-root': {
                width: windowWidth * 0.07,
                height: windowWidth * 0.07,
            },
            flexShrink: 0,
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
        checkboxContainer: {
            display: 'flex',
            justifyContent: 'space-between',
            width: '100%',
            marginTop: 15,
        },
        /** @type {import('react').CSSProperties} */
        botaoCheckbox: {
            color: getColourElement('text'),
            marginLeft: 30,
            /** @type {import('react').CSSProperties} */
            '.MuiCheckbox-root': {
                color: getColourElement('text'),
                /** @type {import('react').CSSProperties} */
                '&.Mui-checked': {
                    color: getColourElement('button'),
                },
            },
        },
        /** @type {import('react').CSSProperties} */
        botaoRadio: {
            color: getColourElement('text'),
            flexDirection: 'row',
            marginTop: 5,
            marginLeft: 41,
            /** @type {import('react').CSSProperties} */
            '.MuiRadio-root': {
                color: getColourElement('text'),
                /** @type {import('react').CSSProperties} */
                '&.Mui-checked': {
                    color: getColourElement('button'),
                },
            },
        },
        /** @type {import('react').CSSProperties} */
        title: {
            fontSize: 28,
            fontWeight: "bold",
            width: '100%',
            marginBottom: 0,
            marginLeft: 41,
            marginTop: 90,
            color: getColourElement('text')
        },
        inputTextoOutro: {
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
                backgroundColor: getColourElement('input'),     //Classe do Conteúdo do Input
                color: getColourElement('inputText')
            },
            marginTop: 5,
            marginLeft: 40,
            width: '80%'
        },
    };

    window.addEventListener("resize", () => {
        setDimensions({
            height: window.innerHeight,
            width: window.innerWidth
        })
    });

    const handleVisibleDialog = () => {
        setVisible(!visible);
    };

    const handleOutroCheckboxPress = () => {
        const isCurrentlyVisible = showOutroInput;
        setShowOutroInput(!isCurrentlyVisible);

        if (isCurrentlyVisible) {
            setAuxOutro(casoAtual.otherIntubationReason);
            atualizarDadosCaso({ otherIntubationReason: '' });
        } else if (!isCurrentlyVisible) {
            atualizarDadosCaso({ otherIntubationReason: auxOutro });
            setAuxOutro('');
        }
    };

    const handleProximo = () => {
        setTextInfo({
            title: 'Gasometra',
            text: 'O paciente tem Gasometria Arterial já analisada?',
            action:[
                {
                    name: 'Sim',
                    func: () => navigate('/caso/3')
                },
                {
                    name: 'Não',
                    func: () => navigate('/caso/5')
                },
            ]
        });
        handleVisibleDialog();
    };

    const showInfo = (motivoKey) => {
        const infoText = INFO_MOTIVOS[motivoKey] || 'Nenhuma informação adicional disponível.';
        setTextInfo({
            title: motivoKey,
            text: infoText
        })
        handleVisibleDialog();
    };

    useEffect(() => {
        if (casoAtual.otherIntubationReason) {
            setShowOutroInput(true);
        } 
    }, [showOutroInput]);

    if (dimensions.width > dimensions.height) {
        return (
            <div style={styles.backgroundLandscape}>
                <h1 style={{color: getColourElement('text')}}>POR FAVOR USAR O CELULAR EM PÉ</h1>
            </div>
        );
    }

    return (
        <div style={styles.background}>
            <MenuOpcoes stylesBotao={styles.botaoMenu}/>
            <BotaoVoltar stylesBotao={styles.botaoVoltar} alternativo={true}/>
            <div style={styles.container}>
                <h1 style={styles.title}>Motivos da Intubação</h1>
                <RadioGroup
                    name="radio-buttons-group"
                    sx={styles.botaoRadio}
                    value={casoAtual.intubationReasons}
                    onChange={(event) => atualizarDadosCaso({ intubationReasons: event.target.value })}
                >
                    {MOTIVOS_INTUBACAO.map((item) => (
                        <div
                            key={item.key}
                            style={styles.checkboxContainer}
                        >   
                            <FormControlLabel
                                label={item.label}
                                value={item.key}
                                control={<Radio />}
                            />
                            <Botao style={styles.botaoInfo} onClick={() => showInfo(item.key)}>
                                <InfoOutlinedIcon />
                            </Botao>
                        </div>
                    ))}
                </RadioGroup>

                <FormControlLabel
                    label={"Outro:"}
                    sx={[styles.botaoCheckbox, {marginTop: 10}]}
                    control={<Checkbox checked={showOutroInput} />}
                    onClick={handleOutroCheckboxPress}
                />
                {showOutroInput && (
                    <InputTexto
                        style={styles.inputTextoOutro}
                        placeholder="Descreva as Condições"
                        value={casoAtual.otherConditions}
                        onChange={(event) => atualizarDadosCaso({ otherConditions: event.target.value })}
                        mode="outlined"
                        multiline
                    />
                )}
            </div>
            <div style={styles.containerBotao}>
                <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleProximo()}> Próximo </Botao>
            </div>
            <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={textInfo.title} DialogTexto={textInfo.text} DialogAction={textInfo.action}/>
        </div>
    );
};