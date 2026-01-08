import { Button, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function Tarjeta(props : any) {

    //console.log(props.datos.image);
    const [ocultarModal, setOcultarModal] = useState(false)

    function verModal(){
        setOcultarModal(true)
    }

    

  return (
    <TouchableOpacity style={styles.container}
        onPress={()=>verModal()}>
      <Text style={{textAlign:'center', fontSize:25}}>{props.datos.name}</Text>

      <View style={styles.fila}>
        <Text style={{width:'70%', textAlign:'justify'}}
        >{props.datos.description}</Text>
        <Image
        style={styles.img}
        source={{uri: props.datos.image}}>
         </Image>
      </View>

      <Modal visible={ocultarModal}>
        <Text>DETALLES</Text>
        <Button title='Cerrar'></Button>
      </Modal>
      
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    fila:{
        flexDirection:'row-reverse',
        width:'90%',
    },
    container:{
        backgroundColor:'#529fb6ff',
        margin:5,
        height:160,
        borderRadius:10,
    },
    img:{
        height:90,
        width:60,
        resizeMode:'contain',
    }
})