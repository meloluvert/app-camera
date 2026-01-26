import React, { Component } from 'react'
import { View, Text, Image, Button, StyleSheet, TextInput, TouchableOpacity, TouchableWithoutFeedbackBase } from 'react-native'
class App extends Component {

  constructor(props) {
    super(props)
    this.state = {
      numero: 0,
      botao: "Já",
      ultimo: null
    }
    this.start = this.start.bind(this)
    this.clean = this.clean.bind(this)
    //variavel do timer
    this.timer = null;
  }

  start() {

    if (this.timer != null) {
      clearInterval(this.timer);
      this.timer = null
      this.setState({
        botao: "Já"
      })
    } else {
      this.setState({
        botao: "Parar"
      })
      this.timer = setInterval(() => {
        this.setState({ numero: this.state.numero + 0.01 })
      }, 10);
    }
  }
  clean() {
    if (this.timer != null) {
      clearInterval(this.timer)
      this.timer = null
     
    }
    this.setState({ ultimo:this.state.numero,numero: 0, botao: 'Já' })

  }
  render() {
    return (
      <View style={styles.container}>
        <Image source={require("./src/cronometro.png")}
          style={styles.cronometro} />

        <Text style={styles.timer}>{this.state.numero.toFixed(2)}</Text>
        <View style={styles.btnArea}>
          <TouchableOpacity style={styles.btn} onPress={this.start}>
            <Text style={styles.btnTexto}>
              {this.state.botao}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={this.clean}>
            <Text style={styles.btnTexto}>
              Limpar
            </Text>
          </TouchableOpacity>


        </View>

        <View style={styles.areaUltima}>
          <Text style={styles.textoCorrida}> { this.state.ultimo > 0 ? "Último tempo: " + this.state.ultimo.toFixed(2) +"s" : ""} </Text>

        </View>
      </View>



    )
  }
}
export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#00aeef"
  },
  timer: {
    marginTop: -160,
    color: "#fff",
    fontSize: 65,
    fontWeight: "bold"
  },
  img: {
    width: 250,
    height: 250
  },
  textoFrase: {
    color: "#dd7b22",
    fontSize: 20,
    margin: 30,
    fontStyle: "italic",
    textAlign: "center"
  },
  botao: {
    width: 230,
    height: 50,
    borderWidth: 2,
    borderColor: "#dd7b22",
    borderRadius: 25
  },
  btnArea: {
    flexDirection: 'row',
    marginTop: 70,
    height: 40
  },
  btn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: "center",
    backgroundColor: "#fff",
    height: 40,
    margin: 17,
    borderRadius: 9
  },
  btnTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00aeef'
  },
  areaUltima:{
    marginTop:40
  },
  textoCorrida:{
    fontSize:25,
    fontStyle:'italic',
    color:"#fff"
  }
})
