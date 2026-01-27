import React, { Component } from 'react'
import { View, Text, Image, Switch, StyleSheet, TextInput, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import Slider from '@react-native-community/slider';

let colors = {
  primary: "#7f0aca"
}
class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      dados_usuario: {
        nome: "",
        idade: 16,
        sexo: 'M',
        limite: 1000,
        estudante: false
      },
      clicou: false
    }

  }

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Banco NeuBank</Text>
        {!this.state.clicou ?
          <View style={styles.box}>
            <Text style={styles.formLabel}>Nome</Text>
            <TextInput style={styles.inputText} onChangeText={
              (value) => this.setState({ dados_usuario: { ...this.state.dados_usuario, nome: value } })}
              placeholder='João da Silva Santos' />
            <Text style={styles.formLabel}>Idade</Text>
            <Slider
              minimumValue={16}
              maximumValue={120}
              onValueChange={(value) => this.setState({ dados_usuario: { ...this.state.dados_usuario, idade: value.toFixed(0) } })}
              thumbTintColor={colors.primary}
              minimumTrackTintColor={colors.primary}
            />
            <Text>{this.state.dados_usuario.idade} anos</Text>
            <Text style={styles.formLabel}>Sexo</Text>
            <Picker
              onValueChange={(value, index) => this.setState({ dados_usuario: { ...this.state.dados_usuario, sexo: value } })}
              style={styles.formPicker}

            >
              <Picker.item value="F" label="Feminino" />
              <Picker.item value="M" label="Masculino" />
            </Picker>

            <Text style={styles.formLabel}>Seu Limite</Text>
            <Slider
              minimumValue={100}
              maximumValue={3000}
              onValueChange={(value) => this.setState({
                dados_usuario: {
                  ...this.state.dados_usuario,
                  limite: value.toFixed(2)
                }
              })}
              thumbTintColor={colors.primary}
              minimumTrackTintColor={colors.primary}
              value={this.state.limite}
            />
            <Text>R$ {this.state.dados_usuario.limite}</Text>
            <View style={{ flexDirection: 'row', alignItems: "center", justifyContent: 'space-between' }}>
              <Text style={styles.formLabel}>Estudante</Text>
              <Switch
                style={styles.formSwitch}
                value={this.state.dados_usuario.estudante}
                thumbColor={colors.primary}
                onValueChange={(value) => this.setState({ dados_usuario: { ...this.state.dados_usuario, estudante: value } })}
              />
            </View>
            <TouchableOpacity style={styles.button} onPress={
              () => this.state.dados_usuario.nome == '' ?
                alert("Preencha o nome!") : this.setState({ clicou: true })
            }>
              <Text style={{ textAlign: 'center', color: "white" }} > Abrir conta </Text>
            </TouchableOpacity>
          </View>
          :
          <View style={styles.box}>
            <Text style={{ fontSize: 25, textAlign: 'center' }}>Conta Cadastrada!</Text>
            <Text style={{ fontSize: 15 }}>Nome: {this.state.dados_usuario.nome}</Text>
            <Text>Idade: {this.state.dados_usuario.idade} anos</Text>
            <Text>Sexo: {this.state.dados_usuario.sexo == "M" ? "Masculino" : "Feminino"}</Text>
            <Text>Limite: R$ {this.state.dados_usuario.limite}</Text>
            <Text>É estudante: {this.state.dados_usuario.estudante ? "Sim" : "Não"}</Text>

          </View>
        }
      </View>
    );
  }
}
export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.toString(),
    alignItems: "center",
    justifyContent: "center",
    gap: 2
  },
  inputText: {
    borderColor: colors.primary,
    borderWidth: 2,
    borderRadius: 7
  },
  box: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: 'bold',
    backgroundColor: "#fff",
    width: "90%",
    borderRadius: 5,
    padding: 10,
    gap: 3,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 6.65,
  },
  formLabel: {
    fontSize: 20
  },
  formPicker: {
    borderColor: colors.primary,
    borderWidth: 2,
    borderRadius: 7,
  },
  title: {
    fontSize: 34,
    color: "#fff",
    fontFamily: "fantasy"
  },
  button: {
    backgroundColor: colors.primary,
    padding: 10,
    textAlign: "center",
    borderRadius: 7
  },
  formSwitch: {
  }
})
