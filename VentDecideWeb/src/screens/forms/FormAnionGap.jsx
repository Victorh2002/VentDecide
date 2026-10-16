import { useContext, useState } from 'react';
import { useNavigate, Navigate } from 'react-router';
import InputTexto from '../../components/InputTexto'
import Botao from '../../components/Botao';
import MenuOpcoes from '../../components/MenuOpcoes';
import BotaoVoltar from '../../components/BotaoVoltar';
import { CasoContext } from '../../contexts/CasoContext';
import { DarkThemeContext } from '../../contexts/DarkThemeContext';
import { calculosService } from '../../utils/calculosService';
// import { validateStep } from '../../utils/validationService';

export function FormAnionGap(){
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    const { casoAtual, atualizarDadosCaso, handleDecimal } = useContext(CasoContext);
    const { getColourElement } = useContext(DarkThemeContext);

    const [resultados, setResultados] = useState({
        anionGap: casoAtual.anionGap,
        anionGapCorrected: casoAtual.anionGapCorrected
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
        /** @type {import('react').CSSProperties} */
        text: {
            fontSize: 18,
            marginTop: 30,
            marginBottom: 0,
            marginLeft: 30,
            color: getColourElement('text')
        },
    };

    window.addEventListener("resize", () => {
        setDimensions({
            height: window.innerHeight,
            width: window.innerWidth
        })
    });

    const handleCalcular = () => {
        const { hco3, na, cl, albumin } = casoAtual;

        const anionGapResult = calculosService.calculateAnionGap(na, cl, hco3);
        let anionGapCorrectedResult = null;
        if(albumin < 3.5){
            anionGapCorrectedResult = calculosService.calculateAnionGapCorrected(anionGapResult, albumin);
        }
        
        setResultados({
            anionGap: anionGapResult,
            anionGapCorrected: anionGapCorrectedResult
        });

        atualizarDadosCaso({
            anionGap: anionGapResult,
            anionGapCorrected: anionGapCorrectedResult
        });
    };

    if (casoAtual.acidBaseStatus !== 'Acidose Metabólica') {
        return <Navigate to={'/menu'} replace/>
    }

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
                <h1 style={styles.title}>Gap Aniônico</h1>
                <p style={styles.text}>
                    Como o resultado da Relação Ácido-Base foi de Acidose Metabólica informe as informações abaixo.
                </p>
                <InputTexto
                    label="Sódio (Na⁺) (mEq/L)"
                    placeholder="135 - 145"
                    style={styles.inputTexto}
                    value={String(casoAtual.na || '')}
                    onChange={(event) => atualizarDadosCaso({ na: event.target.value })}
                />
                <InputTexto
                    label="Cloro (Cl⁻) (mEq/L)"
                    placeholder="95 - 105"
                    style={styles.inputTexto}
                    value={String(casoAtual.cl || '')}
                    onChange={(event) => atualizarDadosCaso({ cl: event.target.value })}
                />
                <InputTexto
                    label="Albumina (g/dL)"
                    placeholder="3.5 - 5.5"
                    style={styles.inputTexto}
                    value={String(casoAtual.albumin || '').replace(".", ",")}
                    onChange={(event) => atualizarDadosCaso({ albumin: handleDecimal(event.target.value) })}
                />
            </div>
            <div style={styles.containerBotao}>
                <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => handleCalcular()}> Calcular </Botao>
            </div>
            {resultados.anionGap !== null && resultados.anionGapCorrected === null &&
                <>
                    <div style={styles.resultsContainer}>
                        <h1 style={styles.resultTitle}>Resultados:</h1>
                        <p style={styles.textDados}>Gap Aniônico: {resultados.anionGap ? resultados.anionGap.toFixed(2) : 'N/A'}</p>
                    </div>
                    <div style={styles.containerBotao}>
                        <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => navigate('/caso/5')}> Próximo </Botao>
                    </div>
                </>
            }
            {resultados.anionGap !== null && resultados.anionGapCorrected !== null && 
                <>
                    <div style={styles.resultsContainer}>
                        <h1 style={styles.resultTitle}>Resultados:</h1>
                        <p style={styles.textDados}>Gap Aniônico: {resultados.anionGap ? resultados.anionGap.toFixed(2) : 'N/A'}</p>
                        <p style={styles.textDados}>Gap Aniônico Corrigido: {resultados.anionGapCorrected ? resultados.anionGapCorrected.toFixed(2) : 'N/A'}</p>
                        {resultados.anionGap < 8 && <p style={styles.textDados}>Gap Aniônico reduzido: Menor concentração de ânions não mensurados ou interferência na medição. Ex: Hipoalbuminemia, algumas paraproteinemias; mais raramente, interferências laboratoriais</p>}
                        {resultados.anionGap >= 8 && resultados.anionGap <= 12 && <p style={styles.textDados}>Gap Aniônico normal: Perda de bicarbonato, geralmente acompanhada de aumento do cloro. Ex: Diarreia, acidose tubular renal, administração excessiva de solução salina.</p>}
                        {resultados.anionGap > 12 && <p style={styles.textDados}>Gap Aniônico aumentado: Acúmulo de ânions não mensurado/ Ex: Acidose láctica, cetoacidose, insuficiência renal avançada.</p>}
                    </div>
                    <div style={styles.containerBotao}>
                        <Botao style={[styles.botao, {backgroundColor: getColourElement('button')}]} onClick={() => navigate('/caso/5')}> Próximo </Botao>
                    </div>
                </>
            }
        </div>
    );
}