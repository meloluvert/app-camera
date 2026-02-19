import React, { useState } from "react";
import { RegisterContainer, RegisterTypeButton, RegisterLabel } from "./style";
import Feather from '@expo/vector-icons/Feather';
export default function ResgisterTypes({ type, sendTypeChanged }) {
    const [typeChecked, setTypeChecked] = useState(type);
    
    function changeType(newType) {
        setTypeChecked(newType);
        sendTypeChanged(newType);
    }
    
    return (
        <RegisterContainer>
            <RegisterTypeButton onPress={() => changeType("receita")} checked={typeChecked === "receita"}>
                <Feather name="arrow-up" size={30} color={typeChecked === "receita" ? "#12A454" : "#969CB2"} />
                <RegisterLabel>Receita</RegisterLabel>
            </RegisterTypeButton>
            <RegisterTypeButton onPress={() => changeType("despesa")} checked={typeChecked === "despesa"}>
                <Feather name="arrow-down" size={30} color={typeChecked === "despesa" ? "#E83F5B" : "#969CB2"} />
                <RegisterLabel>Despesa</RegisterLabel>
            </RegisterTypeButton>

        </RegisterContainer>
    );
}