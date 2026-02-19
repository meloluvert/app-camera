import React, { useState } from "react";
import { Background, Input, SubmitButton, SubmitText } from "./style";
import Header from "../../components/Header";
import { SafeAreaView, TouchableWithoutFeedback, Keyboard,Alert } from "react-native";
import ResgisterTypes from "../../components/RegisterTypes";
import api from "../../services/api";
import { format } from "date-fns";
import { useNavigation } from "@react-navigation/native";

export default function New() {
    const [labelInput, setLabelInput] = useState("");
    const [valueInput, setValueInput] = useState("");
    const navigation = useNavigation();
    const [type, setType] = useState("receita");
    function handleSubmit() {
        Keyboard.dismiss();
        if(isNaN(parseFloat(valueInput)) || type === null) {
            alert("Preencha todos os campos corretamente.");
            return;
        }
        Alert.alert("Confirme os dados",
             `Tipo: ${type}\nDescrição: ${labelInput}\nValor: ${parseFloat(valueInput).toFixed(2)}`,
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },{
                    text: "Continuar",
                    onPress: () => handleAdd()
                },


            ]
            );
    }

    async function handleAdd() {
        Keyboard.dismiss()
        await api.post("/receive", {
            description: labelInput,
            value: Number(valueInput),
            type: type,
            date: format(new Date(), "dd/MM/yyyy")
        })
        setLabelInput("");
        setValueInput("");
        navigation.navigate("Home");
    }
    return (
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <Background>
                <Header title="Resgistre aqui" />
                <SafeAreaView style={{ flex: 1, alignItems: "center", }}>
                    <Input
                        placeholder="Descrição do gasto/ganho"
                        value={labelInput}
                        onChangeText={setLabelInput}
                    />
                    <Input
                        placeholder="Valor"
                        keyboardType="numeric"
                        value={valueInput}
                        onChangeText={setValueInput}
                    />
                    <ResgisterTypes type={type} sendTypeChanged={(item) =>setType(item)}/>
                    <SubmitButton onPress={handleSubmit}>
                        <SubmitText>Registrar</SubmitText>

                    </SubmitButton>
                </SafeAreaView>
            </Background>
        </TouchableWithoutFeedback>
    );
}
