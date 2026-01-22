import React, { Component } from 'react'
import { View, Text, Image, Button, StyleSheet, TextInput, TouchableOpacity } from 'react-native'
class App extends Component {

  constructor(props) {
    super(props);
    this.frases = [
      "A vida trará coisas boas se tiver paciência.",
      "Demonstre amor e alegria em todas as oportunidades.",
      "Não compense na ira o que lhe falta no argumento.",
      "Defeitos e virtudes são apenas dois lados da mesma moeda.",
      "A maior de todas as torres começa no solo.",
      "Não há que ser forte. Há que ser flexível.",
      "Pelo menos uma vez por dia, dê a si mesmo o privilégio de um sorriso.",
      "A nossa felicidade depende mais do que temos nas nossas cabeças, do que nos nossos bolsos.",
      "A juventude não é uma época da vida, é um estado de espírito.",
      "Podemos escolher o que plantar, mas somos obrigados a colher o que semeamos.",
      "Dê toda a atenção para a formação dos seus filhos, sobretudo pelo exemplo.",
      "Sua visão se tornará clara apenas quando você puder olhar para o seu próprio coração.",
      "A sorte favorece a mente bem preparada.",
      "Sua inteligência o levará a lugares incríveis.",
      "Um amigo fiel é uma forte proteção."
    ];
    this.state = {
      tetxoFrase: '',
      img: require('./src/biscoito.png')
    }

    this.quebraBiscoito = this.quebraBiscoito.bind(this);
  }
  quebraBiscoito(){
    let numeroAleatorio = Math.floor(Math.random() * this.frases.length);
    this.setState({
      textoFrase: '"' + this.frases[numeroAleatorio] +'"',
      img: require('./src/biscoitoAberto.png')
    })


  }


render() {
  return (
    <View style={styles.container}>
      <Image style={styles.img} source={this.state.img}/>
      <Text style={styles.textoFrase}>{this.state.textoFrase}</Text>
      <TouchableOpacity
      style={styles.botao}
      onPress={() => {
        this.quebraBiscoito()
      }}>

        <View style={styles.btnArea}>
          <Text style={styles.btnTexto}>
            Quebrar biscoito
          </Text>
        </View>
      </TouchableOpacity>

    </View>
    
    

  )
}
}
export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop:20,
    alignItems:"center",
    justifyContent:"center"
  },
  img: {
   width:250,
   height:250
  },
  textoFrase: {
    color:"#dd7b22",
    fontSize: 20,
    margin:30,
    fontStyle:"italic",
    textAlign:"center"
  },
  botao:{
    width: 230,
    height:50,
    borderWidth:2,
    borderColor:"#dd7b22",
    borderRadius:25
  },
  btnArea:{
    flex:1,
    flexDirection:'row',
    justifyContent:"center",
    alignItems:"center"
  },
  btnTexto:{
    fontSize:18,
    fontWeight:'bold',
    color:"#dd7b22",
  }
})
