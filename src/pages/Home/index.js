import { useContext, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {Feather} from "@expo/vector-icons";
import Product from "../../components/Product";
import { CartContext } from "../../contexts/CartContext";

export default function Home({ navigation }) {
    const { cart, addItemToCart } = useContext(CartContext);
    const [products, setProducts] = useState([
        {
            id: '1',
            name: "Coca cola",
            price: 19.90
        },
        {
            id: '2',
            name: "Chocolate",
            price: 6.50
        },
        {
            id: '4',
            name: "Queijo 500g",
            price: 15
        },
        {
            id: '5',
            name: "Batata frita",
            price: 23.90
        },
        {
            id: '6',
            name: "Guarana lata",
            price: 6.00
        }
    ]);
    function handleAddToCart(item) {
        addItemToCart(item);
    }


    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Lista de produtos</Text>
                <TouchableOpacity 
                    style={styles.cartContainer}
                    onPress={() => navigation.navigate('Cart')}
                >
                    <Feather name="shopping-cart" size={24} color="#000" />
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{cart?.length}</Text>
                        </View>
                </TouchableOpacity>
            </View>

            <View style={styles.container}>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Product item={item} onAddToCart={(item) => handleAddToCart(item)} />
                )}
            />
            </View>
        </SafeAreaView>
    )
}

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    cartContainer: {
        position: 'relative',
        padding: 8,
    },
    badge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#50c16f',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    container: {
        flex: 1,    
        backgroundColor: '#fff',
    }
});