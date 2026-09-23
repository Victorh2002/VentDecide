import axios from 'axios';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { ProtectedRoute } from "./src/utils/ProtectedRoute"
import { DarkThemeProvider } from "./src/contexts/DarkThemeContext";
import { AuthProvider } from "./src/contexts/AuthContext";
import { CasoProvider } from './src/contexts/CasoContext';
import { MenuScreen } from "./src/screens/MenuScreen";
import { HomeScreen } from "./src/screens/HomeScreen"
import { CadastroScreen } from './src/screens/CadastroScreen';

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
        path: "/menu",
        element: <ProtectedRoute Screen={MenuScreen} restricted={true} />,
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