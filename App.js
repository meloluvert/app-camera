
import "react-native-gesture-handler"
import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, TextInput, FlatList } from "react-native"
import { auth, db } from "./src/firebaseConnection";
import { doc, getDoc, onSnapshot, setDoc, collection, addDoc, getDocs, updateDoc } from "firebase/firestore";
import { UsersList } from "./src/components/User";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "firebase/auth";
import FormUsers from "./src/components/FormUsers";



export default function App() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [authUser, setAuthUser] = useState(null)
const [loading, setLoading ] = useState(true)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthUser({
          email:user.email,
          uid:user.uid
        })

        setLoading(false)
        return;
      }
      setAuthUser(null)
      setLoading(false)

    })
  })
  async function handleCreateUser() {
    const user = await createUserWithEmailAndPassword(auth, email, password)
    setEmail("")
    setPassword("")
  }
  async function handleLogin() {
    const user = await signInWithEmailAndPassword(auth, email, password).then((user) => {

      setAuthUser({
        email: user.user.email,
        uid: user.user.uid
      })
    }).catch((error) => {
      console.log(error)
    })
    setEmail("")
    setPassword("")
  }
  async function handleLogout() {
    await signOut(auth)
    setAuthUser(null)
  }

  if(authUser){
    return (
      <View style={styles.container}>
        <FormUsers/>
</View>
    )
  }
  return (
    <View style={styles.container}>
      {loading && <Text>Carregando informações</Text>}
      {authUser && <Text>Usuário logado: {authUser.email}</Text>}
      <Text style={{ marginHorizontal: 8, fontSize: 18, color: "#000" }}>Email:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu email..."
        keyboardType="email-address"

        value={email}
        onChangeText={(text) => setEmail(text)} />
      <Text style={{ marginHorizontal: 8, fontSize: 18, color: "#000" }}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Sigite seu senha..."
        secureTextEntry={true}

        value={password}
        onChangeText={(text) => setPassword(text)}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Faça login</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={handleCreateUser}>
        <Text style={styles.buttonText}>Criar uma conta</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, {backgroundColor:"red"}]} onPress={handleLogout}>
        <Text style={styles.buttonText}>Sair da comta</Text>
      </TouchableOpacity>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 32,

  },
  input: {
    marginHorizontal: 8,
    borderWidth: 2,

  },
  button: {
    backgroundColor: "#000",
    marginHorizontal: 8,
    padding: 8,
    gap: 4,
    marginVertical: 2
  },
  buttonText: {
    color: "#fff",
    textAlign: "center"
  }
})