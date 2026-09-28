import { useContext, useState } from 'react';
import { useNavigate } from 'react-router';
import InputTexto from '../../components/InputTexto'
import Botao from '../../components/Botao';
import MenuOpcoes from '../../components/MenuOpcoes';
import BotaoVoltar from '../../components/BotaoVoltar';
import { CasoContext } from '../../contexts/CasoContext';
import { DarkThemeContext } from '../../contexts/DarkThemeContext';
import { calculosService } from '../../utils/calculosService';
// import { validateStep } from '../../utils/validationService';

export function FormGasometria(){
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const { casoAtual, atualizarDadosCaso, handleDecimal } = useContext(CasoContext);
    const { getColourElement } = useContext(DarkThemeContext);

    const [resultados, setResultados] = useState({
        pao2Fio2: casoAtual.pao2Fio2Ratio,
        acidBaseStatus: casoAtual.acidBaseStatus,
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
            fontSize: 28,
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
            marginRight: 30,
            borderColor: getColourElement('reusultBoxBorder'),
            backgroundColor: getColourElement('reusultBoxBackground')
        },
    };

    window.addEventListener("resize", () => {
        setDimensions({
            height: window.innerHeight,
            width: window.innerWidth
        })
    });

    const handleCalcular = () => {
        const { ph, paco2, hco3, pao2, fio2_gasometry} = casoAtual;

        const pao2Fio2Result = calculosService.calculatePao2Fio2(pao2, fio2_gasometry);
        const acidBaseStatusResult = calculosService.interpretAcidBase(ph, paco2, hco3);
        
        setResultados({
            pao2Fio2: pao2Fio2Result,
            acidBaseStatus: acidBaseStatusResult,
        });

        atualizarDadosCaso({
            pao2Fio2Ratio: pao2Fio2Result,
            acidBaseStatus: acidBaseStatusResult,
        });
    };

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
                <h1 style={styles.title}>Dados da Gasometria</h1>
                <InputTexto
                    label="pH"
                    placeholder="7.35 - 7.45"
                    style={styles.inputTexto}
                    value={String(casoAtual.ph || '').replace(".", ",")}
                    onChange={(event) => atualizarDadosCaso({ ph: handleDecimal(event.target.value) })}
                />
                <InputTexto
                    label="PaCO₂ (mmHg)"
                    placeholder="35 - 45"
                    style={styles.inputTexto}
                    value={String(casoAtual.paco2 || '')}
                    onChange={(event) => atualizarDadosCaso({ paco2: event.target.value })}
                />
                <InputTexto
                    label="PaO₂ (mmHg)"
                    placeholder="80 - 100"
                    style={styles.inputTexto}
                    value={String(casoAtual.pao2 || '')}
                    onChange={(event) => atualizarDadosCaso({ pao2: event.target.value })}
                />
                <InputTexto
                    label="HCO₃⁻ (mEq/L)"
                    placeholder="22 - 26"
                    style={styles.inputTexto}
                    value={String(casoAtual.hco3 || '')}
                    onChange={(event) => atualizarDadosCaso({ hco3: event.target.value })}
                />
                <InputTexto
                    label="Excesso de Base (BE) (mEq/L)"
                    placeholder="-2 - +2"
                    style={styles.inputTexto}
                    value={String(casoAtual.be || '')}
                    onChange={(event) => atualizarDadosCaso({ be: event.target.value })}
                />
                <InputTexto
                    label="SaO₂ (%)"
                    placeholder="95 - 100"
                    style={styles.inputTexto}
                    value={String(casoAtual.sao2 || '')}
                    onChange={(event) => atualizarDadosCaso({ sao2: event.target.value })}
                />
                <InputTexto
                    label="FiO₂ (%)"
                    placeholder="21 - 100"
                    style={styles.inputTexto}
                    value={String(casoAtual.fio2_gasometry || '')}
                    onChange={(event) => atualizarDadosCaso({ fio2_gasometry: event.target.value })}
                />
                <InputTexto
                    label="Ppico (cmH₂O)"
                    placeholder="<35"
                    style={styles.inputTexto}
                    value={String(casoAtual.ppico || '')}
                    onChange={(event) => atualizarDadosCaso({ ppico: event.target.value })}
                />
                <InputTexto
                    label="Pplato (cmH₂O)"
                    placeholder="≤30"
                    style={styles.inputTexto}
                    value={String(casoAtual.pplato || '')}
                    onChange={(event) => atualizarDadosCaso({ pplato: event.target.value })}
                />
            </div>
            <div style={styles.containerBotao}>
                <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleCalcular()}> Calcular </Botao>
            </div>
            {resultados.pao2Fio2 !== null && resultados.acidBaseStatus !== '' && 
                <>
                    <div style={styles.resultsContainer}>
                        <p style={styles.resultTitle}>Resultados:</p>
                        <p style={styles.textDados}>Relação PaO₂/FiO₂: {resultados.pao2Fio2 ? resultados.pao2Fio2.toFixed(2) : 'N/A'}</p>
                        <p style={styles.textDados}>Interpretação Ácido-Base: {resultados.acidBaseStatus || 'N/A'}</p>
                    </div>
                    <div style={styles.containerBotao}>
                        <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={resultados.acidBaseStatus === 'Acidose Metabólica' ? () => navigate('/caso/4') : () => navigate('/caso/5')}> Próximo </Botao>
                    </div>
                </>
            }
        </div>
    );
};