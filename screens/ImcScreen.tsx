import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function ImcScreen() {

  const [altura, setAltura] = useState(0)
  const [peso, setPeso] = useState(0)

  function calcular(){
    //Alert.alert("TITULO" , cuerpo del mensaje") ---> Emulador
    //alert("cuerpo del mensaje")  ----> Web
    let IMC = (peso) / (altura * altura)

    if(IMC <=18){
      alert("El paciente posee un peso bajo")
    }else if(IMC >=25){
      alert("El paciente posee sobrepeso")
    }else{
      alert("Posee un peso adecuado")
    }

  }

  return (
    <View style={styles.container}>
      <Text>IMC</Text>

      <TextInput 
      placeholder='Ingresa la altura en metros'
      style={styles.input}
      onChangeText={ (texto) => setAltura(+texto) }
      ></TextInput>

      <TextInput 
      placeholder='Ingresa el peso en kg'
      style={[styles.input, {marginBottom:50}]}
      onChangeText={ (texto) => setPeso(+texto) }
      ></TextInput>

      <Button 
      onPress={calcular}
      title='Calcular' color={'#19bebeff'}
      ></Button>
    </View>
  )
}

const styles = StyleSheet.create({
  input:{
    backgroundColor:"#7bf177ff",
    fontSize:25,
    margin:3,
    width:"85%",
    height: 55,
    borderRadius:20,
    paddingHorizontal:20,
    borderWidth:2
  },
  container:{
    backgroundColor: "#9b8cc0",
    flex:1,
    justifyContent:'center',
    alignItems:'center'

  }
})