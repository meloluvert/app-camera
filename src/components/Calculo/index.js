import React, { Component } from 'react'
import { View, Text, Image, Switch, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Modal } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker'
import Slider from '@react-native-community/slider';
import { colors } from '../../styles/global';
class Calculo extends Component {
  constructor(props) {
    super(props)
    this.calculo = this.calculo.bind(this)
  }
  calculo(){
    return this.props.preco_alcool / this.props.preco_gasolina < 0.7 ? "Álcool" : "Gasolina"
  }
  render() {
    return (

      <View
        style={styles.container}
      >
        <View style={styles.titleSection}>
          <Image
            source={require('../../../assets/gas.png')}
            style={styles.pageIcon}
          />
          <Text style={styles.title}>Compensa usar {this.calculo()}</Text>
        </View>

        <View style={styles.information}>
            <Text style={styles.infoTitle}>Com os preços:</Text>
          <Text style={styles.infoDesc}>Álcool (preço pro litro): {Number(this.props.preco_alcool).toFixed(2)}</Text>
          <Text style={styles.infoDesc}>Gasolina (preço pro litro): {Number(this.props.preco_gasolina).toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.enterButton}>
          <Text style={{color:"#ffffff", textAlign:"center"}}   onPress={this.props.fechar}>
          Calcular novamente
          </Text>
          </TouchableOpacity>


      </View>

    );
  }
}
export default Calculo;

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
    fontSize: 30,
    color:colors.green
  },
  titleSection: {
    justifyContent: "center",
    alignItems: "center",
    gap:3
  },
  information: {
    width: "90%",
    gap: 6
  },
  infoTitle:{
    fontSize:25, 
    fontWeight:"bold",
    color:"white",
    textAlign:"center"
  },
  infoDesc: {
    fontSize: 20,
    color: "white",
    textAlign:"center"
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
