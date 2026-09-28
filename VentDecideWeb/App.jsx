import axios from 'axios';
import { createBrowserRouter, redirect } from "react-router";
import { RouterProvider } from "react-router/dom";

import { authService } from './src/services/authService';
import { DarkThemeProvider } from "./src/contexts/DarkThemeContext";
import { AuthProvider } from "./src/contexts/AuthContext.jsx";
import { CasoProvider } from './src/contexts/CasoContext';
import { MenuScreen } from "./src/screens/MenuScreen";
import { HomeScreen } from "./src/screens/HomeScreen"
import { CadastroScreen } from './src/screens/CadastroScreen';
import { ResetPasswordScreen } from './src/screens/ResetPasswordScreen';
import { CasoRender } from './src/utils/CasoRender.jsx';

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeScreen />,
    },
    {
        path: "/cadastro",
        element: <CadastroScreen />,
    },
    {
        path: "/recuperacao-senha/:token",
        loader: async ({params}) => {
            try {
                await authService.verifyToken(params);
                return;  
            } catch (error) {
                throw redirect('/');
            }
        },
        element: <ResetPasswordScreen />,
    },
    {
        path: "/menu",
        loader: async () => {
            try {
                await authService.verify();
                return;
            } catch (error) {
                throw redirect('/');
            }
        },
        element: <MenuScreen />,
    },
    {
        path: "/caso/:passo",
        loader: async ({params}) => {
            try {
                await authService.verify();
                return params;
            } catch (error) {
                throw redirect('/');
            }
        },
        element: <CasoRender />,
    },
]);

const App = () => {
    axios.defaults.withCredentials = true;
    return (
        <AuthProvider>
            <CasoProvider>
                <DarkThemeProvider>
                    <RouterProvider router={router}/>
                </DarkThemeProvider>
            </CasoProvider>
        </AuthProvider>
    );
}

export default App;