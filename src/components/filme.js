import React, { useState } from "react"
import { View, Text, StyleSheet, Image, TouchableOpacity, Modal } from "react-native"
import Detalhes from "./Detalhes"

export default function Filme({data}){
    const [visibleModal, setVisibleModal] = useState(false)
    return (
        <View>
            <View style={StyleSheet.card}>
                <Text style={styles.titulo}>{data.nome}</Text>

                <Image 
                source={{uri: data.foto}}
                style={styles.capa}
                />


                <View style={styles.areaBotao}>
                    <TouchableOpacity style={styles.botao} onPress={() => setVisibleModal(true)}>
                        <Text style={styles.botaoTexto}>Leia mais</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <Modal animationType="slide" transparent={true} visible={visibleModal}>
                <Detalhes filme={data} voltar={() =>setVisibleModal(false)}/>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    card:{
        margin:15,
        backgroundColor:"#FFF",
        elevation:2,
    },
    capa:
    {
        height:250,
        zIndex:2
    },
    titulo:{
        padding:15,
        fontSize:18,
        marginTop:15
    },
    areaBotao:{
        alignItems:"flex-end",
        marginTop:-45,
        zIndex:9
    },
    botao:{
        width:100,
        backgroundColor:"#09a6ff",
        opacity:1,
        padding:8,
        borderTopLeftRadius:5,
        borderBottomLeftRadius:5,

    },
    botaoTexto:{
        color:"#fff",
        textAlign:"center"
    }
})