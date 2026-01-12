import { createStackNavigator } from "@react-navigation/stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { NavigationContainer } from "@react-navigation/native";

import HomeScreen from "../screens/HomeScreen";
import JuegosScreen from "../screens/JuegosScreen";
import Formulario1Screen from "../screens/Formulario1Screen";
import Formulario3Screen from "../screens/Formulario3Screen";

const Stack = createStackNavigator ()
const Drawer = createDrawerNavigator()
const Top = createMaterialTopTabNavigator()

function MyStack(){
    return(
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name="Home" component={HomeScreen}></Stack.Screen>
            <Stack.Screen name="Drawer" component={MyDrawer}></Stack.Screen>
        </Stack.Navigator>
    )
}

function MyDrawer(){
    return(
        <Drawer.Navigator>
            <Drawer.Screen name="Juegos" component={JuegosScreen}></Drawer.Screen>
            <Drawer.Screen name="Formularios" component={MyTop}></Drawer.Screen>
        </Drawer.Navigator>
    )
}

function MyTop(){
    return(
        <Top.Navigator>
            <Top.Screen name="Formulario1" component={Formulario1Screen}></Top.Screen>
            <Top.Screen name="Formulario3" component={Formulario3Screen}></Top.Screen>
        </Top.Navigator>
    )
}

export default function MainNav(){
    return(
        <NavigationContainer>
            <MyStack></MyStack>
        </NavigationContainer>
    )
}