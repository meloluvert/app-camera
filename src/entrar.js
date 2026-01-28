import React, { Component } from 'react'
import { View, Text, Image, Switch, StyleSheet, TextInput, TouchableOpacity, ScrollView, FlatList, Button, Modal } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker'
import Slider from '@react-native-community/slider';

class Entrar extends Component {
 
  render() {
    return (

            <View style={{ width:"100%",backgroundColor:"#292929", height:350, borderRadius:10}}>
              <Text style={{color:"#FFF", fontSize:28, paddingVertical:10}}>Seja Bem-vindo</Text>
              <Button title="Sair" onPress={this.props.fechar}/>

            </View>
              
    );
  }
}
export default Entrar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 25,
    alignItems:'center',
    justifyContent:"center"

  },

})
