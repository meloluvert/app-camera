
import "react-native-gesture-handler"
import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, TextInput, FlatList } from "react-native"
import { db, auth } from "../firebaseConnection";
import { doc, getDoc, onSnapshot, setDoc, collection, addDoc, getDocs, updateDoc } from "firebase/firestore";
import { UsersList } from "../components/User"
import { signOut } from "firebase/auth";

export default function FormUsers() {
  const [nome, setNome] = useState("")
  const [idade, setIdade] = useState("")
  const [cargo, setCargo] = useState("")

  const [users, setUsers] = useState([])

  const [showForm, setShowForm] = useState(true)
  const [isEditing, setIsEditing] = useState("null")
  useEffect(() => {
    async function getDados() {
      const usersRef = collection(db, "users")


      onSnapshot(usersRef, (snapshot) => {
        let list = []
        snapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() })
        })
        setUsers(list)
      })
    }

    getDados()

  }, [])

  async function handleRegister() {
    await addDoc(collection(db, "users"), {
      nome: nome,
      idade: idade,
      cargo: cargo
    }).then(() => {
      setNome("")
      setIdade("")
      setCargo("")
    }).catch((error) => {
      console.log(error)
      alert(error)
    })


  }

  function handleToggle(params) {
    setShowForm(!showForm)
  }
  function editUser(data) {
    setNome(data.nome)
    setIdade(data.idade)
    setCargo(data.cargo)
    setIsEditing(data.id)
  }
  async function handleEditUser() {
    const docRef = doc(db, "users", isEditing)
    updateDoc(docRef, {
      nome: nome, idade: idade, cargo:cargo
    })
    setIsEditing("")
    setNome("")
      setIdade("")
      setCargo("")
  }
  async function handleLogout() {
      await signOut(auth)
    }
  return (
    <View >

      {showForm &&
        <View>

          <Text style={styles.label}>Nome: </Text>
          <TextInput style={styles.input}
            placeholder="Digite seu nome..."
            value={nome}
            onChangeText={(text) => setNome(text)}
          />
          <Text style={styles.label}>idade: </Text>
          <TextInput style={styles.input}
            placeholder="Sua idade"
            value={idade}
            keyboardType="numeric"
            onChangeText={(text) => setIdade(text)}
          />
          <Text style={styles.label}>cargo: </Text>
          <TextInput style={styles.input}
            placeholder="Digite seu nome..."
            value={cargo}
            onChangeText={(text) => setCargo(text)}
          />
          {isEditing == "" ?
           <TouchableOpacity style={styles.button} onPress={handleRegister}>
           <Text style={styles.buttonText}>Adicionar</Text>
         </TouchableOpacity>
          
          : 
          <TouchableOpacity style={styles.button} onPress={handleEditUser}>
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
          }
          

        </View>

      }

      <TouchableOpacity onPress={handleToggle} style={{ marginTop: 8 }}>
        <Text style={{ textAlign: "center" }}> {showForm ? 'Esconder Formulário' : "Adicionar usuário"} </Text>
      </TouchableOpacity>

      <Text style={{ marginVertical: 14, marginHorizontal: 8, fontSize: 20, color: "#000" }}>
        Usuários:
      </Text>
      <FlatList
        style={styles.lista}
        data={users}
        keyExtractor={(item) => String(item.id)}
        renderItem={
          ({ item }) => <UsersList data={item} handleEdit={
            (item) => editUser(item)
          } />

        }

      />
      <TouchableOpacity style={[styles.button, {backgroundColor:"red"}]} onPress={handleLogout}>

        <Text>Sair da conta</Text>
      </TouchableOpacity>
    </View>
  )
}
const styles = StyleSheet.create({
  button: {
    backgroundColor: "black",
    marginHorizontal: 8,
    padding: 3,
    borderRadius: 5
  },
  buttonText: {
    padding: 8,
    color: "#FFF",
    textAlign: "center"
  },
  label: {
    color: "#000",
    fontSize: 16,
    marginBottom: 4,
    marginHorizontal: 8
  },
  input: {
    borderWidth: 1,
    marginHorizontal: 8,
    marginVertical: 8
  },
  lista: {
    paddingVertical: 6

  }
})