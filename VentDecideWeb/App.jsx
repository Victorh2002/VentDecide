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
import { ErrorScreen } from './src/screens/ErrorScreen.jsx';
import { CasoRender } from './src/utils/CasoRender.jsx';

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeScreen />,
        errorElement: <ErrorScreen /> 
    },
    {
        path: "/cadastro",
        element: <CadastroScreen />,
        errorElement: <ErrorScreen />
    },
    {
        path: "/recuperacao-senha/:token",
        loader: async ({params}) => {
            try {
                await authService.verifyToken(params);
                return params;  
            } catch (error) {
                throw redirect('/erro');
            }
        },
        element: <ResetPasswordScreen />,
        errorElement: <ErrorScreen />
    },
    {
        path: "/menu",
        loader: async () => {
            try {
                await authService.verify();
                return;
            } catch (error) {
                throw redirect('/erro');
            }
        },
        element: <MenuScreen />,
        errorElement: <ErrorScreen /> 
    },
    {
        path: "/caso/:passo",
        loader: async ({params}) => {
            try {
                await authService.verify();
                return params;
            } catch (error) {
                throw redirect('/erro');
            }
        },
        element: <CasoRender />,
        errorElement: <ErrorScreen /> 
    },
    {
        path: "/erro",
        element: <ErrorScreen />
    }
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