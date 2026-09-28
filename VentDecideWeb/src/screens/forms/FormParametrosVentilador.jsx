import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { MenuItem } from '@mui/material';
import InputTexto from '../../components/InputTexto'
import Botao from '../../components/Botao';
import MenuOpcoes from '../../components/MenuOpcoes';
import BotaoVoltar from '../../components/BotaoVoltar';
import DialogComponent from '../../components/DialogComponent';
import { CasoContext } from '../../contexts/CasoContext';
import { DarkThemeContext } from '../../contexts/DarkThemeContext';
import { calculosService } from '../../utils/calculosService';

const modoVentilatorio = [
    { label: 'VCV', value: 'vcv' },
    { label: 'PCV', value: 'pcv' },
    { label: 'PSV', value: 'psv' },
];

export function FormParametrosVentilador(){
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const { casoAtual, atualizarDadosCaso, limparCaso, inserirCaso, atualizarCaso, handleDecimal } = useContext(CasoContext);
    const { getColourElement } = useContext(DarkThemeContext);
    const [suggestionText, setSuggestionText] = useState('');

    const [visible, setVisible] = useState(false);
    const [textDialog, setTextDialog] = useState({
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
            marginTop: 30,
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
        title: {
            fontSize: 26,
            fontWeight: "bold",
            width: '100%',
            marginBottom: 0,
            marginTop: 90,
            marginLeft: 30,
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
        textDados: {
            fontSize: 16,
            marginTop: 20,
            marginBottom: 0,
            whiteSpace: 'pre-line',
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
            marginLeft: 30,
            width: '80%'
        },
        /** @type {import('react').CSSProperties} */
        resultTitle: { 
            fontWeight: 'bold',
            fontSize: 18, 
            marginBottom: 5,
            marginTop: 0,
            color: getColourElement('text')
        },
        /** @type {import('react').CSSProperties} */
        resultsContainer: { 
            marginTop: 15, 
            padding: 15, 
            borderRadius: 8 ,
            border: '1px solid',
            marginLeft: 30,
            borderColor: getColourElement('reusultBoxBorder'),
            backgroundColor: getColourElement('reusultBoxBackground')
        },
        /** @type {import('react').CSSProperties} */
        text: {
            fontSize: 18,
            marginTop: 30,
            marginBottom: 0,
            marginLeft: 30,
            color: getColourElement('text')
        },
        /** @type {import('react').CSSProperties} */
        inputSelect: {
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
                    color: getColourElement('placeholder')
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
            marginLeft: 30,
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

    const handleSalvar = async () => {
        let response;

        try {
            if (casoAtual.id) {
                response = await atualizarCaso(casoAtual.id);
            } else {
                response = await inserirCaso();
            }

            setTextDialog({
                title: 'Sucesso',
                text: 'O caso foi salvo com sucesso!',
                action: [{
                    name: 'Ok',
                    func: () => navigate('/menu', {replace: true})
                }]
            });
            handleVisibleDialog();
            limparCaso();
        } catch (error) {
            if (error.cause === "connection_error") {
                setTextDialog({
                    title: 'Sem Conexão',
                    text: 'Por favor, verifique sua conexão com a internet.',
                    action: ''
                });
                handleVisibleDialog();
            } else {
                console.log(error);
                const errorMessage = error.response?.data?.error || "Não foi possível salvar o caso. Tente novamente.";
                setTextDialog({
                    title: 'Erro ao Salvar',
                    text: errorMessage,
                    action: ''
                });
                handleVisibleDialog();
            }
        }
    }

    useEffect(() => {
        const pesoPredito = calculosService.calculatePredictedWeight(casoAtual.height, casoAtual.gender);

        let suggestions = calculosService.getVentilationSuggestions(casoAtual.intubationReasons, pesoPredito);

        if (casoAtual.ventilationMode === "") {
            suggestions = calculosService.getVentilationSuggestions(casoAtual.intubationReasons, pesoPredito);
            atualizarDadosCaso({
                ventilationMode: "vcv",
                vt_vcv: suggestions.vt_vcv,
                rr: suggestions.rr,
                peep: suggestions.peep,
                ti_vcv: suggestions.ti_vcv,
            });   
        }

        let text = 'Com base nos dados fornecidos, aqui estão algumas recomendações como ponto de partida.\n\n';

        text += `• Protocolo Sugerido: VT de ${suggestions.vt_vcv} ml, RR de ${suggestions.rr} ipm, PEEP de ${suggestions.peep} cmH₂O, Ti de ${suggestions.ti_vcv}.`; 

        if (casoAtual.ph) {
            const extraSuggestions = calculosService.getGasometrySuggestions({
                ph: casoAtual.ph,
                paco2: casoAtual.paco2,
                pao2Fio2Ratio: casoAtual.pao2Fio2Ratio
            });

            if (extraSuggestions.length > 0) {
                text += '\n\nSugestões Adicionais (com base na Gasometria):\n\n';
                text += extraSuggestions.join('\n');
            }
        }

        setSuggestionText(text);
    }, []);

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
                <h1 style={styles.title}>Parâmetros Ventilatórios</h1>
                <div style={styles.resultsContainer}>
                    <h1 style={styles.resultTitle}>Sugestões de Parâmetros Iniciais:</h1>
                    <p style={styles.textDados}>{suggestionText}</p>
                </div>
                <InputTexto 
                    id="select" 
                    label="Modo Ventilatório"
                    value={casoAtual.ventilationMode} 
                    onChange={event => atualizarDadosCaso({ventilationMode: event.target.value})} 
                    select 
                    style={styles.inputSelect}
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
                    {modoVentilatorio.map((item, index) => (
                        <MenuItem disableRipple key={index} value={item.value}>{item.label}</MenuItem>
                    ))}
                </InputTexto>
                {casoAtual.ventilationMode === "vcv" && 
                    <div> 
                        <InputTexto
                            label="Volume Corrente (VT)"
                            placeholder="Digite o VT"
                            style={styles.inputTexto}
                            value={String(casoAtual.vt_vcv || '')}
                            onChange={(event) => atualizarDadosCaso({ vt_vcv: event.target.value })}
                        />
                        <InputTexto
                            label="Fluxo (L/min)"
                            placeholder="Digite o Fluxo"
                            style={styles.inputTexto}
                            value={String(casoAtual.flow_vcv || '')}
                            onChange={(event) => atualizarDadosCaso({ flow_vcv: event.target.value })}
                        />
                        <InputTexto
                            label="Tempo Inspiratório (Ti)"
                            placeholder="Digite o Ti"
                            style={styles.inputTexto}
                            value={String(casoAtual.ti_vcv || '').replace(".", ",")}
                            onChange={(event) => atualizarDadosCaso({ ti_vcv: handleDecimal(event.target.value) })}
                        />
                    </div>
                }
                {casoAtual.ventilationMode === "pcv" && 
                    <div> 
                        <InputTexto
                            label="Pressão Inspiratória (PIP)"
                            placeholder="Digite a PIP"
                            style={styles.inputTexto}
                            value={String(casoAtual.pip_pcv || '')}
                            onChange={(event) => atualizarDadosCaso({ pip_pcv: event.target.value })}
                        />
                        <InputTexto
                            label="Tempo Inspiratório (Ti)"
                            placeholder="Digite o Ti"
                            style={styles.inputTexto}
                            value={String(casoAtual.ti_pcv || '').replace(".", ",")}
                            onChange={(event) => atualizarDadosCaso({ ti_pcv: handleDecimal(event.target.value) })}
                        />
                    </div>
                }

                {casoAtual.ventilationMode === "psv" && 
                    <div> 
                        <InputTexto
                            label="Pressão de Suporte (PS)"
                            placeholder="Digite a PS"
                            style={styles.inputTexto}
                            value={String(casoAtual.ps_psv || '')}
                            onChange={(event) => atualizarDadosCaso({ ps_psv: event.target.value })}
                        />
                        <InputTexto
                            label="PEEP (cmH₂O)"
                            placeholder="Digite a PEEP"
                            style={styles.inputTexto}
                            value={String(casoAtual.peep_psv || '')}
                            onChange={(event) => atualizarDadosCaso({ peep_psv: event.target.value })}
                        />
                        <InputTexto
                            label="Tempo Inspiratório (Ti)"
                            placeholder="Digite o Ti"
                            style={styles.inputTexto}
                            value={String(casoAtual.ti_vcv || '')}
                            onChange={(event) => atualizarDadosCaso({ ti_vcv: event.target.value })}
                        />
                    </div>
                }
                <InputTexto
                    label="Frequência Respiratória (RR)"
                    placeholder="Digite a RR"
                    style={styles.inputTexto}
                    value={String(casoAtual.rr || '')}
                    onChange={(event) => atualizarDadosCaso({ rr: event.target.value })}
                />
                <InputTexto
                    label="PEEP (cmH₂O)"
                    placeholder="Digite a PEEP"
                    style={styles.inputTexto}
                    value={String(casoAtual.peep || '')}
                    onChange={(event) => atualizarDadosCaso({ peep: event.target.value })}
                />
                <InputTexto
                    label="FiO₂ (%)"
                    placeholder="Digite o FiO₂"
                    style={styles.inputTexto}
                    value={String(casoAtual.fio2_ventilation || '')}
                    onChange={(event) => atualizarDadosCaso({ fio2_ventilation: event.target.value })}
                />
                <InputTexto
                    label="Trigger"
                    placeholder="Digite o Trigger"
                    style={styles.inputTexto}
                    value={String(casoAtual.trigger || '')}
                    onChange={(event) => atualizarDadosCaso({ trigger: event.target.value })}
                />
            </div>
            <div style={styles.containerBotao}>
                <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleSalvar()}> Salvar </Botao>
            </div>
            <DialogComponent visible={visible} onClose={handleVisibleDialog} DialogTitulo={textDialog.title} DialogTexto={textDialog.text} DialogAction={textDialog.action}/>
        </div>
    );
}