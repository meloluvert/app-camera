import React, { Component } from "react"
import { View, Text, Image, TouchableOpacity } from "react-native"
import { StyleSheet } from "react-native";
class Lista extends Component {
    constructor(props) {
        super(props);
        this.state = {
            feed: this.props.data
        }
        this.mostraLikes = this.mostraLikes.bind(this)
        this.like = this.like.bind(this)
        this.carregaIcone = this.carregaIcone.bind(this)
    }
    mostraLikes(likers) {
        if (likers > 0) {
            return <Text style={styles.likes}>{likers} {likers >1 ? "curtidas" : "curtida"}</Text>
        }
    }
    like (){
        let feed = this.state.feed 
        if(feed.likeada === true){
            this.setState({
                feed:{
                    ...feed,
                    likeada:false,
                    likers: feed.likers-1
                }
            })
        }else {
            this.setState({
                feed:{
                    ...feed,
                    likeada:true,
                    likers: feed.likers+1
                }
            })
        }
    }
    carregaIcone(likeada){
        return likeada ? require("../img/likeada.png") : require("../img/like.png") 
    }

    render() {
        return (
            <View style={styles.areafeed}>
                <View style={styles.viewPerfil}>
                    <Image

                        source={{ uri: this.state.feed.imgperfil }}
                        style={styles.fotoPerfil} />

                    <Text style={styles.nomeUsuario}>{this.state.feed.nome}</Text>
                </View>

                <Image
                    resizeMode="cover"
                    source={{ uri: this.state.feed.imgPublicacao }}
                    style={styles.fotoPublicacao} />

                <View style={styles.areaBtn}>
                    <TouchableOpacity onPress={this.like}>
                        <Image
                            source={this.carregaIcone(this.state.feed.likeada)}
                            style={styles.iconeLike}
                        />

                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.btnSend}>
                        <Image
                            source={require("../img/send.png")}
                            style={styles.iconeLike}
                        />

                    </TouchableOpacity>
                    
                </View>
                {this.mostraLikes(this.state.feed.likers)}
                <View style={styles.viewRodape}>
                    <Text style={styles.nomeRodape}>
                        {this.state.feed.nome}
                    </Text>
                    <Text style={styles.descRodape}>
                        {this.state.feed.descricao}
                    </Text>
                </View>

            </View>
        )
    }
}

export default Lista;


const styles = StyleSheet.create({
    areafeed: {

    },
    nomeUsuario: {
        fontSize: 22,
        textAlign: "left",
        color: "#000"
    },
    fotoPerfil: {
        width: 50,
        borderRadius: 25,
        height: 50
    },
    fotoPublicacao: {
        flex: 1,
        height: 400,
        alignItems: 'center'
    },
    viewPerfil: {
        flexDirection: "row",
        flex: 1,
        alignItems: "center",
        gap: 3,
        padding: 8,
    },
    areaBtn: {
        flexDirection: "row",
        padding: 5,
        gap: 5

    },
    iconeLike: {
        width: 33,
        height: 33
    },
    viewRodape: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        paddingHorizontal: 5
    },
    nomeRodape: {
        fontWeight: "bold"
    },
    descRodape: {
        fontSize: 15,
        color: "#000"
    },
    likes:{
        fontWeight:"bold",
        marginLeft:5
    }
})