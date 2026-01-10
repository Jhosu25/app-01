import { useEffect, useState } from 'react'
import { Alert, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'


export default function Formulario1Screen() {


  const [cancion, setCancion] = useState(" ")
  const [tiempo, setTiempo] = useState(0.0)
  const [genero, setGenero] = useState(" ")

  const [activar, setActivar] = useState(false)

  useEffect(() => {

    if( isNaN(tiempo) ){
      setTiempo(0)
    }

    if(tiempo > 10){
      Alert.alert("Advertencia","La cancion es muy larga")
      setTiempo(0)
    }
  }, [ tiempo ])


  function guardar(){

    if( cancion.trim () === "" || genero.trim() === "" ){
      Alert.alert("Error","No se aceptan valores en blanco")
    }else{
      Alert.alert("Mensaje", `Cancion: ${cancion}, dura ${tiempo}`)
    }
    
  }


  return (
    <View>
      <Text>Formulario1</Text>

      <Text>Desea Escribir?</Text>
      <Switch
      value={activar}
      onValueChange={ (valor) => setActivar(valor) }
      ></Switch>

<TextInput
placeholder='Ingresar Cancion'
style={styles.input}
onChangeText={(texto) => setCancion(texto)}
></TextInput>      

    
<TextInput
placeholder='Ingresar tiempo'
style={styles.input}
onChangeText={(texto) => setTiempo(+texto)}
value={tiempo.toString()}
></TextInput>


<TextInput
placeholder='Ingresar genero'
style={styles.input}
onChangeText={(texto) => setGenero(texto)}
></TextInput>

<Button 
disabled={ !activar }
title='Registrar'
onPress={()=>guardar()}></Button>

    </View>
  )
}

const styles = StyleSheet.create({
    input:{
        backgroundColor:"#7bf177ff",
        fontSize:30,
        margin:5,
    }
})