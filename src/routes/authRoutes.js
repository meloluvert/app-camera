import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import SignIn from "../pages/SignIn";
import SignUp from "../pages/SignUp";

const AuthStack = createNativeStackNavigator();

export default function AuthRoutes() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen name="SignIn" component={SignIn} options={
        {
          headerShown:false
        }
      } />
      <AuthStack.Screen name="SignUp" component={SignUp}
      options={
        {
          headerStyle:{
            backgroundColor:"#4700c3",
            borderBottomWidth: 1,
            borderBottomColor: "#00b94a"
          },
          headerTintColor:"#fff",
          headerTitleStyle:{
            fontSize: 18,
            fontWeight: "bold"
          },
          headerTitle: "Voltar",
          headerBackTitleVisible: false
        }
      }
      />
    </AuthStack.Navigator>
  )
}