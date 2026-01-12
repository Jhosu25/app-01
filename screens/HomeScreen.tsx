import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function HomeScreen( {navigation} : any ) {
  return (
    <View style={styles.container }>
      <Text>HomeScreen</Text>
      <Pressable onPress={()=> navigation.navigate("Drawer")}>
        <Text>INGRESAR</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center'
  }
})        