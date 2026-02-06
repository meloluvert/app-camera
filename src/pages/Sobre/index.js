import React, {useLayoutEffect} from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { useRoute, useNavigation } from '@react-navigation/native';

import { Button } from 'react-native';
export default function Sobre(){
  //SÍNCRONO, só monta depois de caregar
  const navigation = useNavigation()

  return(
    <View style={styles.container}>
      <Button title="Seus contatos" onPress={() => navigation.navigate("Contato", {nome:'hy'})}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})