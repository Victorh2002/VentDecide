import { StyleSheet, View, Image, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importe suas telas
import { HomeScreen } from './src/screens/homeScreen';
import { MenuScreen } from './src/screens/menuScreen';
import { CasoEstudoScreen } from './src/screens/casoEstudoScreen'

const Stack = createNativeStackNavigator();

function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Menu" component={MenuScreen} />
                <Stack.Screen name="CasoEstudo" component={CasoEstudoScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default App;
