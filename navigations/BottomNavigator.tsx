import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";

import WelcomeScreen from "../screens/WelcomeScreen";
import FormularioScreen from "../screens/FormularioScreen";
import ImcScreen from "../screens/ImcScreen";

const Tab = createBottomTabNavigator()

function MyTabs (){
    return(
        <Tab.Navigator initialRouteName="Formulario">
            <Tab.Screen name="Welcome" component={WelcomeScreen}
            options={{headerShown: false}}></Tab.Screen>
            <Tab.Screen name="Formulario" component={FormularioScreen}></Tab.Screen>
            <Tab.Screen name="IMC" component={ImcScreen}></Tab.Screen>
        </Tab.Navigator>
    )
}

export default function BottomTab(){
    return(
        <NavigationContainer>
            <MyTabs></MyTabs>
        </NavigationContainer>
    )
}