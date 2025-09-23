import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AuthProvider, AuthContext } from './src/contexts/AuthContext';
import { CasoProvider } from './src/contexts/CasoContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { CadastroScreen } from './src/screens/CadastroScreen';
import { MenuScreen } from './src/screens/MenuScreen';
import { CasoEstudoScreen } from './src/screens/CasoEstudoScreen';

const Stack = createNativeStackNavigator();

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
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {token == null ? (
                    <>
                        <Stack.Screen name="Home" component={HomeScreen} />
                        <Stack.Screen name="Cadastro" component={CadastroScreen} />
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

export default function App() {
    return (
        <PaperProvider>
            <AuthProvider>
                <CasoProvider>
                    <AppNavigator />
                </CasoProvider>
            </AuthProvider>
        </PaperProvider>
    );
}