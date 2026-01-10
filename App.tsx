import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import BottomTab from './navigations/BottomNavigator';
import StackNav from './navigations/StackNavigator';
import Formulario1Screen from './screens/Formulario1Screen';
import JuegosScreen from './screens/JuegosScreen';
import Formulario3Screen from './screens/Formulario3Screen';

export default function App() {
  return (
    //<StackNav></StackNav>
    //<Formulario1Screen></Formulario1Screen>
    //<JuegosScreen></JuegosScreen>
    <Formulario3Screen></Formulario3Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
