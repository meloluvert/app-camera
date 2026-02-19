import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
export const AuthContext = createContext({});
import api from "../services/api";

import AsyncStorage from "@react-native-async-storage/async-storage";
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    async function loadStorage() {
      try {
        const storagedToken = await AsyncStorage.getItem("@financasToken");

        if (storagedToken) {
          try {
            const response = await api.get("/me", {
              headers: {
                Authorization: `Bearer ${storagedToken}`
              }
            });
            api.defaults.headers.common['Authorization'] = `Bearer ${storagedToken}`;
            setUser(response.data);
          } catch (error) {
            console.log("Erro ao validar token:", error.message);
            await AsyncStorage.removeItem("@financasToken");
            setUser(null);
          }
        }
      } catch (error) {
        console.log("Erro ao carregar storage:", error.message);
      } finally {
        setLoading(false);
      }
    }
    loadStorage();
  }, [])

  async function signUp(email, password, name) {
    setLoadingAuth(true)
    try {
      const response = await api.post("/users", {
        name,
        email,
        password
      });
      setLoadingAuth(false)
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao cadastrar usuário:", error.response?.data || error.message);
      setLoadingAuth(false);
    }
  }

  async function signIn(email, password) {
    setLoadingAuth(true);
    try {
      const response = await api.post("/login", {
        email,
        password
      });
      const { id, name, token } = response.data;

      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      await AsyncStorage.setItem("@financasToken", token);

      setUser({ id, name, email });
      setLoadingAuth(false);

    } catch (error) {
      console.log("Erro ao fazer login:", error);
      setLoadingAuth(false);
    }
  }

  async function signOut() {
    try {
      await AsyncStorage.removeItem("@financasToken");
      api.defaults.headers.common['Authorization'] = "";
      setUser(null);
    } catch (error) {
      console.log("Erro ao fazer logout:", error.message);
    }
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, signUp, signIn, signOut, loadingAuth, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
