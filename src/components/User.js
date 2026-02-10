import { View, StyleSheet, Text, TouchableOpacity, Alert } from "react-native"
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { db } from "../firebaseConnection";
import { deleteDoc, doc } from "firebase/firestore";
export function UsersList({ data, handleEdit }) {
    async function handleDeleteUser() {
        Alert.alert('Confirmação', `Deseja deletar ${data.nome}?`, [
            {
                text: 'Cancelar',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
            },
            {
                text: 'OK', onPress: async () => {

                    const docRef = doc(db, "users", data.id)
                    await deleteDoc(docRef);
                }
            },
        ]);
    }
    function handleEditUser(){
        handleEdit(data)
    }
    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.textList}>
                    Nome: {data.nome}

                </Text>
                <Text style={styles.textList}>
                    Idade: {data.idade} anos

                </Text>

                <Text style={styles.textList}>
                    Cargo: {data.cargo}

                </Text>
            </View>
            <View style={{ flexDirection: "row" }}>
                <TouchableOpacity style={styles.button} onPress={handleEditUser}>
                    <MaterialIcons name="edit" size={40} color="white" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={handleDeleteUser}>
                    <AntDesign name="delete" size={40} color="white" />
                </TouchableOpacity>
            </View>


        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: "#5599eb",
        padding: 8,
        borderRadius: 4,
        marginBottom: 14,
        marginHorizontal: 8,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"

    },
    textList: {
        color: "#f0f0f0",
        fontSize: 18

    }
})