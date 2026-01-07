import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function WelcomeScreen() {
  return (
    <ImageBackground 
      style={styles.container}
      source={{uri: "https://4kwallpapers.com/images/walls/thumbs_3t/24974.jpg"}}>

      <Text style={{color:'white' , fontSize: 40}}>Welcome</Text>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})