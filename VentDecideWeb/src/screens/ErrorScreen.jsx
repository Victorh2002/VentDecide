import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import { DarkThemeContext } from "../contexts/DarkThemeContext";

export const ErrorScreen = () =>{
    const { getColourElement } = useContext(DarkThemeContext);

    const navigate = useNavigate();

    const styles = {
        /** @type {import('react').CSSProperties} */
        backgroundLandscape: {
            display: 'flex',
            height: '100vh',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: getColourElement('background')
        },
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/', {replace: true});
        }, 10000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div style={styles.backgroundLandscape}>
            <h1 style={{color: getColourElement('text')}}>Aconteceu um erro!</h1>
            <p style={{color: getColourElement('text')}}>Você será redirecionado para a tela de login.</p>
        </div>
    );
}