import { Button, FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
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
      {/* -------MODAL------- */}

      <Modal visible={ocultarModal} transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modal}>
          <Text>DETALLES</Text>
          <Text>{props.datos.name}</Text>
          <Image
            style={styles.img2}
            source={{uri: props.datos.image}}>
         </Image>
         <FlatList
          data={props.datos.atributos}
          renderItem={({item})=> <Text>{item}</Text>}>
          
         </FlatList>
          <Button title='Cerrar'
           onPress={()=> setOcultarModal(false)}
          ></Button>

          </View>
          
        </View>
        
      </Modal>
      
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    img2:{
        height:200,
        width:200,
        resizeMode:'contain',
    },
    modal:{
      backgroundColor:'#666',
      height:300,
      width:'90%',
      borderRadius:20,
    },
    modalContainer:{
      backgroundColor:'#b44f4f70',
      flex:1,
      justifyContent:'center',
      alignItems:'center',
      borderRadius:20
    },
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