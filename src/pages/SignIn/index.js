import React, { use, useContext, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { Background, Container, Logo, Input, AreaInput, SubmitButton, SubmitText, Link, LinkText } from "./styles";
import { AuthContext } from "../../contexts/auth";
import { Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
export default function SignIn() {
  const navigation = useNavigation();
  const { signIn, loadingAuth } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <Background>
      <Container
        behavior={Platform.OS === 'ios' ? 'padding' : ''}
        enabled
      >
        <Logo source={require('../../assets/Logo.png')} />
        <AreaInput>
          <Input
            placeholder="Digite seu email"
            value={email}
            onChangeText={(text) => setEmail(text)}
          />
        </AreaInput>
        <AreaInput>
          <Input
            placeholder="Digite sua senha"
            value={password}
            onChangeText={(text) => setPassword(text)}
            secureTextEntry={true}

          />
        </AreaInput>


        <SubmitButton activeOpacity={0.8} onPress={() => signIn(email, password)}>
          {
            loadingAuth ? (
              <ActivityIndicator size={20} color="#fff" />
            ) : (
              <SubmitText>Entrar</SubmitText>
            )
          }
        </SubmitButton>
        <Link onPress={() => navigation.navigate('SignUp')}>
          <LinkText>Cadastrar</LinkText>
        </Link>
      </Container>
    </Background>
  )
}