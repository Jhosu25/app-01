import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function WelcomeScreen({navigation}: any) {
  return (
    <ImageBackground 
      style={styles.container}
      source={{uri: "https://4kwallpapers.com/images/walls/thumbs_3t/24974.jpg"}}>

      <Text style={{color:'white' , fontSize: 40}}>Welcome</Text>

    <TouchableOpacity onPress={()=> navigation.navigate("Local")}
      style={styles.btnLocal}>
      <Text style={{fontSize:30, color:"white"}}>LOCAL </Text>
      <Image 
      style={styles.imgLocal}
      source={require("../assets/images/calabaza.png")}></Image>
    </TouchableOpacity>

    <TouchableOpacity onPress={()=> navigation.navigate("Formulario")}
      style={styles.btnExterno}>
      <Text style={{fontSize:30, color:"white"}}>EXTERNA </Text>
      <Image 
      style={styles.imgExterno}
      source={require("../assets/images/gritar.png")}></Image>

    </TouchableOpacity>

    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  btnExterno:{
    backgroundColor:"#135c19ff",
    height:90,
    width:"50%",
    flexDirection:'row',
    alignItems:"center",
    borderRadius:15,
    justifyContent:"center",
    margin:15
  },
  imgExterno:{
    height:60,
    width:50
  },
  btnLocal:{
    backgroundColor:"#163461ff",
    height:90,
    width:"50%",
    flexDirection:'row',
    alignItems:"center",
    borderRadius:15,
    justifyContent:"center"
  },
  imgLocal:{
    height:60,
    width:50
  },
  container:{
    flex:1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})