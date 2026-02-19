import React from "react";
import { Container, TypeText, IconView, ValorText, Tipo, TouchableOpacity } from "./styles";
import Feather from '@expo/vector-icons/Feather';
import { Alert, View } from "react-native";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

export default function HistoricoList({ data, deleteItem }) {
    function handleDeleteItem() {
        Alert.alert(
            "Excluir item",
            `Deseja excluir o item ${data.description} - R$ ${data.value}?`,
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Excluir",
                    onPress: () => deleteItem(data.id)
                }])}
        return (
            <Container>
                <Tipo>
                    <IconView>
                        <Feather name={data.type === 'receita' ? 'arrow-down-circle' : 'arrow-up-circle'} size={24} color={data.type === 'receita' ? '#12A454' : '#E83F5B'} />
                        <TypeText>{data.type}</TypeText>
                    </IconView>

                    <ValorText>R$ {data.value} </ValorText>
                </Tipo>
                <View style={{ marginTop: 5, flexDirection: 'row', alignItems: 'center', gap: 5, justifyContent: 'space-between' }}>
                    <TypeText>{data.description}</TypeText>
                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }} onPress={handleDeleteItem}>

                        <FontAwesome5 name="trash" size={24} color="#121212" />
                    </TouchableOpacity>
                </View>
            </Container>
        )
    }

