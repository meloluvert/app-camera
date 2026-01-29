import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Detalhes(props) {
    return (
        <View style={styles.container}>
            <View style={styles.modalContainer}>
                <TouchableOpacity style={styles.btnVoltar} onPress={props.voltar}>
                    <Text style={{color:"#fff", fontSize:16}}>Voltar</Text>
                </TouchableOpacity>

                <Text style={styles.titulo}>{props.filme.nome}
                </Text>
                <Text style={styles.sinopse}>Sinopse:</Text>
                <Text style={styles.descricao}>{props.filme.sinopse}</Text>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        marginHorizontal:10,
        alignItems:"center",
        justifyContent:"center"
    },
    modalContainer:{
        height:"80%",
        backgroundColor:"#121212",
        borderTopLeftRadius:5,
        borderTopRightRadius:5,
        width:"90%",
        
    }, btnVoltar:{
        backgroundColor:"#e52246",
        padding:10,
        borderTopLeftRadius:5,
        borderTopRightRadius:5
    },
    titulo:
    {
        textAlign:"center",
        color:"#fff",
        padding:10,
        fontSize:28,
        fontWeight:"bold",

    },
    sinopse:{
        color:"#fff",
        fontSize:18,
        marginBottom:8,
        marginLeft:10
    }, 
    descricao:{
        color:"#FFF",
        marginHorizontal:10
    }
})