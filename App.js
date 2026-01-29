import React, { useEffect, useState } from 'react'
import { View, Text, Image, Switch, StyleSheet, TextInput, ActivityIndicator, FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker'
import api from './src/services/api';
import Filme from './src/components/filme';

export default function App() {
  //sujeitoprogramador.com/r-api/?api=filmes
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    async function loadFilmes(params) {
      const response = await api.get("r-api/?api=filmes")

      setFilmes(response.data)
      setLoading(false)
    }
    loadFilmes()
  }, [])
  if (loading) {
    return (
      <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>

        <ActivityIndicator color={"#121212"} size={100} />
      </View>
    )
  }
  return (

    <View style={styles.container}>
      <FlatList
        data={filmes}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <Filme data={item} />}
      />
    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },


})
