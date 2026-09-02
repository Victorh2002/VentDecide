import React, { useContext, useState } from 'react';
import { View, ActivityIndicator, StatusBar } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthProvider, AuthContext } from './src/contexts/AuthContext';
import { CasoProvider } from './src/contexts/CasoContext';
import { ThemeProvider, ThemeContext } from './src/contexts/ThemeContext';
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
    const { token } = useContext(AuthContext);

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

const AppContents = () => {
    const { darkMode, isLoadingTheme } = useContext(ThemeContext);
    const { isLoadingAuth } = useContext(AuthContext);

    if (isLoadingAuth || isLoadingTheme) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }
    
    return (
        <PaperProvider>
            <CasoProvider>
                <AppNavigator />
                {darkMode ? 
                    <StatusBar 
                        animated={"true"}
                        barStyle={"light-content"}
                    />
                    :
                    <StatusBar 
                        animated={"true"}
                        barStyle={"dark-content"}
                    />
                }
            </CasoProvider>
        </PaperProvider>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <AppContents/>
            </AuthProvider>
        </ThemeProvider>
    );
}