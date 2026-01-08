
import { createStackNavigator} from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import WelcomeScreen from '../screens/WelcomeScreen';
import ListaLocalScreen from '../screens/ListaLocalScreen';
import ListaExternaScreen from '../screens/ListaExternaScreen';

const Stack = createStackNavigator()

function MyStack(){
    return(
        <Stack.Navigator>
            <Stack.Screen name="Welcome" component={WelcomeScreen}></Stack.Screen>
            <Stack.Screen name = "Local" component={ListaLocalScreen}></Stack.Screen>
            <Stack.Screen name = "Formulario" component={ListaExternaScreen}></Stack.Screen>
        </Stack.Navigator>
    )
}

export default function StackNav(){
    return(
        <NavigationContainer>
            <MyStack></MyStack>
        </NavigationContainer>
    )

}