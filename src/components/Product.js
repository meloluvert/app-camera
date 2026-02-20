import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";

export default function Product({ item, onAddToCart }) {
    return (
        <View style={styles.productItem}>
            <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>R$ {item.price.toFixed(2)}</Text>
            </View>
            <TouchableOpacity 
                style={styles.addButton}
                onPress={() => onAddToCart(item)}
            >
                <Feather name="plus" size={24} color="black" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    productItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        backgroundColor: "#3a3a3a"
    },
    productInfo: {
        flex: 1,
    },
    productName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    productPrice: {
        fontSize: 14,
        color: '#c9c9c9',
        marginTop: 4,
    },
    addButton: {
        backgroundColor: '#50c16f',
        borderRadius: 8,
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
});
