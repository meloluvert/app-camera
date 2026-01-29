import React, { useEffect, useState, useRef } from 'react'
import { View, Text, Image, Switch, StyleSheet, TextInput, ActivityIndicator, FlatList, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Keyboard } from 'react-native'

export default function App() {
  const max = 20
  const [quantidade, setQuantidade] = useState(20)
  
 
  return (

    <SafeAreaView style={styles.container}>
     <Text style={styles.tituloQtd}>Pessoas no restaurante</Text>
     <View style={styles.areaQtd}>
      <Text style={styles.textQtd}>{quantidade}</Text>
      
     </View>
     {quantidade === max &&
     <Text style={styles.maxQtdWarning}>Já está no limite de pessoas</Text>
}

  <View style={styles.areaBtn}>
    <TouchableOpacity style={[styles.button,quantidade == max && styles.disabledButton ]}>
      <Text style={[styles.textButton]}
       onPress={()=> {
        if ( quantidade == max) return;
        setQuantidade(quantidade+1)

      }}
      
      >Adicionar</Text>
    </TouchableOpacity>
    <TouchableOpacity style={[styles.button,quantidade == 0 && styles.disabledButton ]}>
      <Text style={styles.textButton}
        onPress={()=> {
          if ( quantidade == 0) return;
          setQuantidade(quantidade-1)

        }}
      >Remover</Text>
    </TouchableOpacity>
  </View>
    </SafeAreaView>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "",
    alignItems:'center',
    justifyContent:"center",
    gap:7
  },  
  text: {
    marginVertical: 25,
    fontSize: 25,
    fontWeight: "bold"

  },
  areaQtd:{
    backgroundColor:"#141414",
    padding:10,
    borderRadius:5,
  }
  ,
  tituloQtd:{
    fontSize:20
  }
  ,
  textQtd:{
    color:"white",
    fontSize:30
  },
  button:{
    backgroundColor:"#027afe",
    padding:7,
    borderRadius:5,
    
  },
  textButton:{
    fontSize:20,
    color:"white"
  },
  areaBtn:{
    justifyContent:"center",
    flexDirection:"row",
    width:"90%",
    gap:20

  },
  disabledButton:{
    backgroundColor:"#ddd"
  },
  maxQtdWarning:{
    padding:3,
    color:"#613000",
    backgroundColor:"#f9b032",
    borderRadius:5,
    fontSize:15
  }


})
