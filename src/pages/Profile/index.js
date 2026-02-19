import React, { useContext } from "react";
import { TouchableOpacity } from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Container, Message, Nome, Button, ButtonText, LogoutButton, LogoutButtonText } from "./styles";
import Header from "../../components/Header";
import { AuthContext } from "../../contexts/auth";
import { useNavigation } from "@react-navigation/native";

export default function Profile() {
    const { user, signOut } = useContext(AuthContext);
    const navigation = useNavigation();

    async function handleLogout() {
        await signOut();
    }

    function handleNavigateNew() {
        navigation.navigate('Registrar');
    }

    return (
        <Container>
            <Header title="Meu perfil" />
            <Message>Bem-vindo de volta,</Message>
            <Nome numberOfLines={1}>{user?.name}</Nome>

            <Button onPress={handleNavigateNew}>
                <MaterialIcons name="add-circle-outline" size={24} color="#fff" />
                <ButtonText>Registrar Gastos</ButtonText>
            </Button>

            <LogoutButton onPress={handleLogout}>
                <MaterialIcons name="logout" size={24} color="#fff" />
                <LogoutButtonText>Sair da Conta</LogoutButtonText>
            </LogoutButton>
        </Container>
    )
}
