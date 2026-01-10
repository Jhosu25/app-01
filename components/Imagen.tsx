import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Imagen() {
  return (
    <View>
      <Text>Imagen</Text>
      <Image 
      style={styles.img}
      source={{uri: "https://4kwallpapers.com/images/walls/thumbs_3t/25028.jpg"}}></Image>
    </View>
  )
}

const styles = StyleSheet.create({
    img:{
        width:300,
        height:400,
    }
})