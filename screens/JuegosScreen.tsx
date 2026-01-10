import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Imagen from '../components/Imagen'
import Descripcion from '../components/Descripcion'

export default function JuegosScreen() {

    const [verImagen, setverImagen] = useState(false)



  return (
    <View>
      <Text style={{ fontSize: 30 }}>JuegosScreen</Text>

      <Button title='ver/ocultar' 
      onPress={() => setverImagen(!verImagen)}></Button>

      { verImagen 
      ? <Imagen></Imagen>
      : <Descripcion></Descripcion>
      }



    </View>  
  )
}

const styles = StyleSheet.create({})