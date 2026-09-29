import { useState, useContext, useEffect } from 'react';
import { RadioGroup, Radio, FormControlLabel, Checkbox } from '@mui/material';
import { patternFormatter } from 'react-number-format';
import InputTexto from '../../components/InputTexto';
import Botao from '../../components/Botao';
import BotaoVoltar from '../../components/BotaoVoltar';
import MenuOpcoes from '../../components/MenuOpcoes';
import EditIcon from '@mui/icons-material/Edit';
import DialogInput from '../../components/DialogInput';
import { CasoContext } from '../../contexts/CasoContext';
import { DarkThemeContext } from '../../contexts/DarkThemeContext';
import { calculosService } from '../../utils/calculosService';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { useNavigate } from 'react-router';
import DialogComponent from '../../components/DialogComponent';

const CONDICOES_PREVIAS = [
    { key: 'DPOC', label: 'DPOC' },
    { key: 'Asma Grave', label: 'Asma Grave' },
    { key: 'ICC', label: 'Insuficiência Cardíaca Congestiva (ICC)' },
    { key: 'Diabetes Mellitus', label: 'Diabetes Mellitus' },
    { key: 'DRC', label: 'Doença Renal Crônica (DRC)' },
    { key: 'Imunossupressão', label: 'Imunossupressão' },
    { key: 'HAS', label: 'Hipertensão Arterial Sistêmica (HAS)' },
];

export const FormIndentificacao = () => {
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const { casoAtual, atualizarDadosCaso } = useContext(CasoContext);
    const { getColourElement } = useContext(DarkThemeContext);

    const [showOutroInput, setShowOutroInput] = useState(false);
    const [auxOutro, setAuxOutro] = useState('');
    const [visibleDialog, setVisibleDialog] = useState(false);
    const [data, setData] = useState(
        casoAtual.birthDate instanceof Date ? casoAtual.birthDate.toLocaleDateString('pt-BR') : ''
    );

    const initialErrorState = {
        caseName: null,
        birthDate: null,
        height: null,
        principalDiagnosis: null,
    }

    const [visible, setVisible] = useState(false);
    const [errors, setErrors] = useState(initialErrorState);
    const [dialogText, setDialogText] = useState({
        title: '',
        text: '',
        action: ''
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
            justifyContent: 'center',
            marginTop: 15,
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
        botaoEditar: {
            color: getColourElement('icon'),
            width: windowWidth * 0.10,
            height: windowWidth * 0.10,
            minWidth: 0,
            padding: 0,
            right: 30,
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
        botaoRadio: {
            color: getColourElement('text'),
            flexDirection: 'row',
            marginTop: 5,
            marginLeft: 30,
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
        botaoCheckbox: {
            color: getColourElement('text'),
            marginTop: 5,
            marginLeft: 20,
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
        title: {
            fontSize: 28,
            fontWeight: "bold",
            width: '70%',
            marginBottom: 0,
            marginTop: 0,
            color: getColourElement('text')
        },
        /** @type {import('react').CSSProperties} */
        titleContainer: {
            display: 'flex',
            overflowWrap: 'break-word',
            wordBreak: 'break-word',
            hyphens: 'auto',
            justifyContent: 'space-between',
            marginTop: 90,
            marginLeft: 30,
        },
        /** @type {import('react').CSSProperties} */
        text: {
            fontSize: 20,
            marginTop: 30,
            marginBottom: 0,
            marginLeft: 30,
            color: getColourElement('text')
        },
        textDados: {
            fontSize: 16,
            marginTop: 20,
            marginBottom: 0,
            marginLeft: 30,
            color: getColourElement('text')
        },
        textDadosPlacholder: {
            fontSize: 16,
            marginLeft: 30,
            marginBottom: 0,
            color: getColourElement('placeholder')
        },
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
            marginLeft: 30,
            width: '80%'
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
            marginLeft: 30,
            width: '80%'
        },
        /** @type {import('react').CSSProperties} */
        helperText: {
            display: errors.caseName ? 'inherit' : 'none',
            color: '#d32f2f',
            marginLeft: 30,
            fontSize: '0.75rem'
        },
    };

    dayjs.extend(customParseFormat);

    window.addEventListener("resize", () => {
        setDimensions({
            height: window.innerHeight,
            width: window.innerWidth
        })
    });

    const handleCheckboxChange = (conditionKey) => {
        const currentConditions = casoAtual.previousConditions || [];
        const newConditions = [...currentConditions];

        if (newConditions.includes(conditionKey)) {
            const index = newConditions.indexOf(conditionKey);
            newConditions.splice(index, 1);
        } else {
            newConditions.push(conditionKey);
        }

        atualizarDadosCaso({ previousConditions: newConditions });
    };

    const handleOutroCheckboxPress = () => {
        setShowOutroInput(!showOutroInput);

        if (showOutroInput) {
            setAuxOutro(casoAtual.otherConditions);
            atualizarDadosCaso({ otherConditions: '' });
        } else if (!showOutroInput) {
            atualizarDadosCaso({ otherConditions: auxOutro });
            setAuxOutro('');
        }
    };

    const handleSaveName = (novoNome) => {
        atualizarDadosCaso({ caseName: novoNome });
    };

    const handleData = (data) => {
        const dataClean = data.replaceAll('/', '');

        let dataFormatada = data;
        if (data.length > 2) {
            dataFormatada = patternFormatter(dataClean, {
                format: '##/##',
                mask: ''
            });
        }
        if (data.length > 5) {
            dataFormatada = patternFormatter(dataClean, {
                format: '##/##/####',
                mask: ''
            });
        }   

        if (dataFormatada.length === 10) {
            if (dayjs(dataFormatada, 'DD/MM/YYYY', true).isValid() === true) {
                atualizarDadosCaso({ birthDate: dayjs(dataFormatada, 'DD/MM/YYYY', true).toDate() });
            }
            setData(dataFormatada);
        } else {
            setData(dataFormatada);
            atualizarDadosCaso({ birthDate: null });
        }
    };

    const handleVisibleDialog = () => {
        setVisibleDialog(!visibleDialog);
    };

    const handleVisible = () => {
        setVisible(!visible);
    };

    const handleProximo = (proximo) => {
        const dadosIndentificacao = {
            caseName: casoAtual.caseName,
            birthDate: casoAtual.birthDate,
            height: casoAtual.height,
            principalDiagnosis: casoAtual.principalDiagnosis,
        };

        setErrors(initialErrorState);

        let errorsAux = initialErrorState;
        let temErro = false;

        for (const dado in dadosIndentificacao) {
            if (!dadosIndentificacao[dado]) {
                errorsAux[dado] = true;
                temErro = true;
            }
        }

        setErrors(errorsAux)

        if (temErro) {
            handleVisible();
            setDialogText({
                title: 'Erro',
                text: 'Tem um ou mais campos em branco, preencha todos para prosseguir para o próximo passo.',
                action: ''
            })
            return;
        }

        navigate(proximo)
    };

    useEffect(() => {
        if (casoAtual.otherConditions) {
            setShowOutroInput(true);
        }
    }, [showOutroInput]);

    const idade = calculosService.calculateAge(casoAtual.birthDate);
    const pesoPredito = calculosService.calculatePredictedWeight(casoAtual.height, casoAtual.gender);
    const imc = calculosService.calculateIMC(pesoPredito, casoAtual.height);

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
            <BotaoVoltar stylesBotao={styles.botaoVoltar}/>
            <div style={styles.container}>
                <div style={styles.titleContainer}>
                    <h1 style={styles.title}>{casoAtual.caseName || 'Novo Caso'}</h1>
                    <Botao style={styles.botaoEditar} onClick={handleVisibleDialog}>
                        <EditIcon />
                    </Botao>
                </div>
                <p style={styles.helperText}>Campo Obrigatório</p>
                <p style={styles.text}>Identificação do Caso</p>
                <InputTexto
                    label="Código do Prontuário"
                    placeholder="Digite o Código"
                    style={styles.inputTexto}
                    value={casoAtual.patientIdentifier}
                    onChange={(event) => atualizarDadosCaso({ patientIdentifier: event.target.value })}
                />
                <p style={styles.textDados}>Sexo</p>
                <RadioGroup
                    name="radio-buttons-group"
                    sx={styles.botaoRadio}
                    value={casoAtual.gender}
                    onChange={(event) => atualizarDadosCaso({ gender: event.target.value })}
                >
                    <FormControlLabel value="feminino" control={<Radio />} label="Feminino" />
                    <FormControlLabel value="masculino" control={<Radio />} label="Masculino" />
                </RadioGroup>
                <InputTexto
                    label="Data de Nascimento"
                    placeholder="DD/MM/AAAA"
                    error={errors.birthDate ? true : false} 
                    helperText={errors.birthDate ? "Campo obrigatório" : ''}
                    style={styles.inputTexto}
                    value={data}
                    maxLength={10}
                    slotProps={{
                        input: {
                            inputProps: {
                                maxlength: '10'
                            }
                        }
                    }}
                    onChange={(event) => handleData(event.target.value)}
                />
                <p style={styles.textDados}>Idade:</p>
                {idade !== null ? <p style={styles.textDados}>{idade} Anos</p> : <p style={styles.textDadosPlacholder}>Aguardando dados...</p>}
                <InputTexto
                    label="Altura (em cm)"
                    placeholder="Digite a Altura"
                    error={errors.height ? true : false} 
                    helperText={errors.height ? "Campo obrigatório" : ''}
                    style={styles.inputTexto}
                    value={String(casoAtual.height || '')}
                    onChange={(event) => atualizarDadosCaso({ height: event.target.value })}
                    type={'number'}
                />
                <InputTexto
                    label="Diagnóstico Principal"
                    placeholder="Digite o Diagnóstico"
                    error={errors.principalDiagnosis ? true : false} 
                    helperText={errors.principalDiagnosis ? "Campo obrigatório" : ''}
                    style={styles.inputTexto}
                    value={casoAtual.principalDiagnosis}
                    onChange={(event) => atualizarDadosCaso({ principalDiagnosis: event.target.value })}
                />
                <p style={styles.textDados}>Peso Predito:</p>
                {pesoPredito !== null ? <p style={styles.textDados}>{pesoPredito.toFixed(2)} Kg</p> : <p style={styles.textDadosPlacholder}>Aguardando dados...</p>}
                <p style={styles.textDados}>IMC:</p>
                {imc !== null ? <p style={styles.textDados}>{imc.toFixed(2)}</p> : <p style={styles.textDadosPlacholder}>Aguardando dados...</p>}
                <p style={styles.textDados}>Condições Prévias Relevantes</p>
                {CONDICOES_PREVIAS.map((item) => (
                    <FormControlLabel
                        key={item.key}
                        label={item.label}
                        sx={styles.botaoCheckbox}
                        control={<Checkbox checked={
                            casoAtual.previousConditions.includes(item.key)
                                ? true
                                : false
                        } />}
                        onClick={() => handleCheckboxChange(item.key)}
                    />
                ))}
                <FormControlLabel
                    label={"Outro:"}
                    sx={styles.botaoCheckbox}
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
                <FormControlLabel
                    label={"Uso de sedação e bloqueador neuromuscular"}
                    sx={[styles.botaoCheckbox, {marginTop: 15}]}
                    control={<Checkbox checked={casoAtual.sedationBlocker} />}
                    onClick={() => atualizarDadosCaso({ sedationBlocker: !casoAtual.sedationBlocker })}
                />
            </div>
            <div style={styles.containerBotao}>
                <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleProximo('/caso/2')}> Próximo </Botao>
            </div>
            <DialogComponent visible={visible} onClose={handleVisible} DialogTitulo={dialogText.title} DialogTexto={dialogText.text}/>
            <DialogInput 
                visible={visibleDialog} 
                onClose={handleVisibleDialog}
                DialogTitulo={'Editar Nome do Caso'}
                DialogInputLabel={'Nome do Caso'} 
                DialogInputPlaceholder={'Digite o nome do caso'}
                DialogInputValue={casoAtual.caseName}
                DialogOnChange={handleSaveName}
                DialogAction={[
                    {
                        name: 'Ok',
                        func: ''
                    },
                ]}
            />
        </div>
    );
}