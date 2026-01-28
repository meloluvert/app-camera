import React, { Component } from 'react'
import { View, Text, Image, Switch, StyleSheet, TextInput, TouchableOpacity, ScrollView, FlatList, Button, Modal } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker'
import Slider from '@react-native-community/slider';
import Entrar from './src/entrar';
class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      modalVisible: false
    }
    this.entrar = this.entrar.bind(this)
    this.fechar = this.fechar.bind(this)

  }

  entrar(){
    this.setState({
      modalVisible:true
    })
  }
  fechar(visible){
    this.setState({
      modalVisible:visible
    })
  }

  render() {
    return (
        <View style={styles.container}>
          <Button title="Entrar"  onPress={this.entrar}/>
          <Modal  transparent={true} animationType='slide' visible={this.state.modalVisible} >
            <View style={{margin:15, flex:1, alignItems:'center', justifyContent:"center"}}>
            <Entrar fechar={()=> this.fechar(false)}/>
              </View>
          </Modal>
        </View>
    );
  }
}
export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 25,
    alignItems:'center',
    justifyContent:"center"

  },

})
