import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CartItem({ item, addAmount, removeAmount }) {
    const { setQuantity } = useContext(CartContext);

    const handleDecrease = () => {
        if (item.quantity > 1) {
            setQuantity(item.id, item.quantity - 1);
            removeAmount(item.price);
        }
    };

    const handleIncrease = () => {
        setQuantity(item.id, item.quantity + 1);
        addAmount(item.price);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={handleDecrease}>
                <Text style={styles.buttonText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.quantity}>{item.quantity}</Text>

            <TouchableOpacity style={styles.button} onPress={handleIncrease}>
                <Text style={styles.buttonText}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    button: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    quantity: {
        fontSize: 16,
        fontWeight: '600',
        minWidth: 30,
        textAlign: 'center',
    },
});