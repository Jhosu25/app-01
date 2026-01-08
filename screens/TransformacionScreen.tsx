import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

// CALCULADORA, TRANSFORMAR DE C A F
//UN CAMPO DE TEXTO Y UN BOTON

export default function TransformacionScreen() {

  const [centigr, setCentigr] = useState(0)
  const [farenht, setFarenht] = useState(0)

  function calcular(){
    let CgF = ((centigr)*18)+32
    alert("La temperatura es " + CgF + "F")
  }

  return (
    <View style={styles.container}>
          <Text>Cambiar De C a F</Text>
    
          <TextInput 
          placeholder='Ingresa la temperatura en C'
          style={styles.input}
          onChangeText={ (texto) => (+texto) }
          ></TextInput>
    
          <Button 
          onPress={calcular}
          title='Calcular Temperatura' color={'#d47b15ff'}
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