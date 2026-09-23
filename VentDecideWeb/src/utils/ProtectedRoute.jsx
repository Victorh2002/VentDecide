import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router";
import { authService } from '../services/authService';

export const ProtectedRoute = ({ Screen, restricted }) => {
    const [permitido, setPermitido] = useState(null);

    const location = useLocation();

    useEffect(() => {
        const verify = async () => {
            try {
                await authService.verify();
                setPermitido(true);
            } catch (error) {
                setPermitido(false);
            }
        };
        verify();
    }, [location.pathname]);

    if (permitido === null && restricted === true) {
        return <h1>AGUARDE... Carregando dados de segurança</h1>;
    }

    if (permitido === false && restricted === true) {
        return <Navigate to='/' />
    }

    return <Screen />;
};