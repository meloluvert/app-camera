import React from "react";
import { Container, Title, ButtonMenu } from "./style";
import Feather from '@expo/vector-icons/Feather';
import { useNavigation } from "@react-navigation/native";

export default function Header({title}) {
    const navigation = useNavigation();
    return (
        <Container>
            <ButtonMenu onPress={() => navigation.openDrawer()}>
                <Feather name="menu" size={24} color="#333"/>
            </ButtonMenu>
            {title && <Title>{title}</Title>}
        </Container>
    )
}