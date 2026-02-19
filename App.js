
import "react-native-gesture-handler"
import React, { useEffect, useState } from 'react';

import { Container, Title, Nome } from "./src/styles";
import { StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import Routes from "./src/routes";
import AuthProvider from "./src/contexts/auth";


export default function App() {

  return (

    <NavigationContainer >
      <StatusBar backgroundColor="#f0f4ff" barStyle="dark-content" />
      <AuthProvider>
        <Routes />

      </AuthProvider>
    </NavigationContainer>
  )
}
