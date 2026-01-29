import React, { useEffect, useState, useRef } from 'react'
import { View, Text, Image, Switch, StyleSheet, TextInput, ActivityIndicator, FlatList, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Keyboard } from 'react-native'
import PickerItem from './src/components/PickerItem';
import { api } from './src/services/api';

export default function App() {

  const [loading, setLoading] = useState(false)
  const [cep, setCep] = useState(0)
  const [cepUser, setCepUser] = useState(null)
  const inputRef = useRef()
  useEffect(() => {

  }, [])

  function limpar() {
    setCep('')
    inputRef.current.focus()
    setCepUser(null)
  }
  async function buscar() {
    setLoading(true)
    if(cep === ''){
      alert("digite um cep válido")
      return;
    }
    try{
      
      const response = await api.get(`/${cep}/json`)
      setCepUser(response.data)
    }catch(error){
      alert(error)
    }finally{
      Keyboard.dismiss
      setLoading(false)
    }
    
  }

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#101215" }}>
        <ActivityIndicator color="#fff" size="large" />
      </View>

    )
  }
  return (

    <KeyboardAvoidingView style={styles.container}>
      <View style={{ alignItems: "center" }}>
        <Text style={styles.text}>Digite o cep desejado</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 25900270"
          value={cep}
          onChangeText={(texto) => setCep(texto)}
          keyboardType='numeric'
          ref={inputRef}
        />

      </View>
      <View style={styles.areaBtn}>
        <TouchableOpacity 
        style={[styles.botao, { backgroundColor: "#1d75cd" }]}
        onPress={buscar}
        >
          <Text style={styles.botaoText}>Buscar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, { backgroundColor: "#cd3e1d" }]}>
          <Text style={styles.botaoText}
          onPress={limpar}
          >Limpar</Text>
        </TouchableOpacity>

      </View>
      {cepUser && (
      <View style={styles.resultado}>
        <Text style={styles.itemText}>CEP: {cepUser.cep}</Text>
        <Text style={styles.itemText}>Logradouro: {cepUser.logradouro}</Text>
        <Text style={styles.itemText}>Bairro: {cepUser.bairro} </Text>
        <Text style={styles.itemText}>Cidade: {cepUser.localidade} </Text>
        <Text style={styles.itemText}>estado: {cepUser.uf}</Text>



      </View>
      )}
    </KeyboardAvoidingView>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "",
  },
  text: {
    marginVertical: 25,
    fontSize: 25,
    fontWeight: "bold"

  },
  input: {
    fontSize: 16,
    borderWidth: 1,
    width: "90%",
    color: "#000",
    fontWeight: "500",
    padding: 10,
    borderColor: "#DDD",
    borderRadius: 5
  },
  areaBtn: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: 15,
    justifyContent: "space-around"
  },
  botao: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    padding: 5
  },
  botaoText: {
    fontSize: 20, color: "white"
  },
  resultado: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    
  },
  itemText: {
    fontSize: 22
  }


})
