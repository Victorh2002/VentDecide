import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { PaperProvider, MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthProvider, AuthContext } from './src/contexts/AuthContext';
import { CasoProvider } from './src/contexts/CasoContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { CadastroScreen } from './src/screens/CadastroScreen';
import { MenuScreen } from './src/screens/MenuScreen';
import { CasoEstudoScreen } from './src/screens/CasoEstudoScreen';
import { ResetPasswordScreen } from './src/screens/ResetPasswordScreen';
import { SobreScreen } from './src/screens/SobreScreen';

const Stack = createNativeStackNavigator();

const linking = {
    prefixes: ['ventdecide://'],
    config: {
        screens: {
            ResetPassword: 'reset-password/:token',
        },
    },
};

const AppNavigator = () => {
    const { isLoading, token } = useContext(AuthContext);

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <NavigationContainer linking={linking}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {token == null ? (
                    <>
                        <Stack.Screen name="Home" component={HomeScreen} />
                        <Stack.Screen name="Cadastro" component={CadastroScreen} />
                        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
                        <Stack.Screen name="Sobre" component={SobreScreen} />
                    </>
                ) : (
                    <>
                        <Stack.Screen name="Menu" component={MenuScreen} />
                        <Stack.Screen name="CasoEstudo" component={CasoEstudoScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const AppTheme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: '#14AE5C',   
        background: '#FFFFFF',
        surface: '#F5F5F5',
        text: '#1E1E1E',
        onSurface: '#1E1E1E',
    },
};

export default function App() {
    
    return (
        <PaperProvider theme={AppTheme}>
            <AuthProvider>
                <CasoProvider>
                    <AppNavigator />
                </CasoProvider>
            </AuthProvider>
        </PaperProvider>
    );
}