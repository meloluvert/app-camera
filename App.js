import React, { Component } from 'react'
import { View, Text, Image, Switch, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Modal } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker'
import Slider from '@react-native-community/slider';
import Calculo from './src/components/Calculo';
import { colors } from './src/styles/global';
class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      preco_alcool:0,
      preco_gasolina:0,
      modalVisible:false
    }

  }



  render() {
    return (

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.titleSection}>
          <Image
            source={require('./assets/logo.png')}
            style={styles.pageIcon}
          />
          <Text style={styles.title}>Qual a melhor opção?</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.formLabel}>Álcool (preço pro litro):</Text>
          <TextInput style={styles.inputText} keyboardType='numeric'  onChangeText={
            (num) => this.setState({preco_alcool: num})
            }/>
          <Text style={styles.formLabel}>Gasolina (preço pro litro):</Text>
          <TextInput style={styles.inputText} keyboardType='numeric' onChangeText={
            (num) => this.setState({preco_gasolina: num})
            }/>
        </View>
        <TouchableOpacity style={styles.enterButton}>
          <Text style={{color:"#ffffff", textAlign:"center"}}   onPress={() => this.setState({modalVisible:true})}>
          Calcular
          </Text>
          </TouchableOpacity>


          <Modal visible={this.state.modalVisible} style={styles.modal} transparent={true} animationType='slide'>
             <Calculo  
             preco_alcool={this.state.preco_alcool}
              preco_gasolina={this.state.preco_gasolina}
              fechar={() => this.setState({modalVisible:false})}/> 
          </Modal>
      </KeyboardAvoidingView>

    );
  }
}
export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: "center",
    backgroundColor: colors.background,
    gap: 14,
  },
  modal:{
    backgroundColor: colors.background,
  },
  title: {
    color: "#fff",
    fontSize: 30
  },
  titleSection: {
    justifyContent: "center",
    alignItems: "center",
    gap:3
  },
  form: {
    width: "90%",
    gap: 6
  },
  formLabel: {
    fontSize: 20,
    color: "white"
  },
  pageIcon: {
    width: 200,
    height: 200
  },
  inputText: {
    backgroundColor: "white",
    width: "100%",
    borderRadius:7
  },
  enterButton:{
    backgroundColor: colors.red  ,
    width:"90%",
    padding:11,
    borderRadius:7
  }


})
