
import { StatusBar, View, Text, StyleSheet } from "react-native";
import Routes from "./src/routes";
import { NavigationContainer } from "@react-navigation/native";
import Cart from "./src/pages/Cart";
import { CartProvider } from "./src/contexts/CartContext";
export default function App() {

  return (
    <CartProvider>
      <NavigationContainer >
        <StatusBar backgroundColor={"#fafafa"} barStyle={"dark-content"} />
        <Routes />
      </NavigationContainer>
    </CartProvider>
  )
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
}); 
