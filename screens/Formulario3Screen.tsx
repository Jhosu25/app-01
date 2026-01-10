import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

//Crear un registro de usuario
//Pedir nombre y edad, adiciona si el usuario es mayor de edad
//se visualiza otro campo para poner 
//hbbies, profesion
//validar que no se almacene  el nombre en blanco



export default function Formulario3Screen() {

    const [nombre, setNombre] = useState(" ")
    const [edad, setEdad] = useState(" ")

    function  guardar(){
        if( nombre.trim() === "" || edad.trim() === "" ){
            alert("No se aceptan valores en blanco")
        }else{
            if( +edad >= 18 ){
                alert(`Nombre: ${nombre}, Edad: ${edad}, es mayor de edad`)
            }else{
                alert(`Nombre: ${nombre}, Edad: ${edad}, es menor de edad`)
            }
        }
    }


  return (
    <View>
      <Text>Formulario3Screen</Text>

    <TextInput
    placeholder='Ingresar Nombre'
    style={styles.input}
    onChangeText={(texto) => setNombre(texto)}
    ></TextInput>      
    
    
    <TextInput
    placeholder='Ingresar Edad'
    style={styles.input}
    onChangeText={(texto) => setEdad(texto)}
    ></TextInput>

    
    <Button title='Guardar'
    onPress={guardar}></Button>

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