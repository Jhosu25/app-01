import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import crash from '../assets/data/crash.json';
import Tarjeta from '../components/Tarjeta';



export default function ListaLocalScreen() {

  //console.log(crash);

  return (
    <View>
      <Text>Lista Local</Text>
      <FlatList
      data={crash}
      renderItem={ ({item}) => <Tarjeta datos = { item }>

      </Tarjeta>}>
      </FlatList>
    </View>
  )
}

const styles = StyleSheet.create({})