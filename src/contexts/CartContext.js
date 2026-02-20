
import React,  { useState } from "react";
import {createContext}  from "react";
export const CartContext = createContext();

export function CartProvider({ children }) {
        const [cart, setCart] = useState([]);
        
        function addItemToCart(item) {
            if (!cart.some(cartItem => cartItem.id === item.id)) {
                setCart([...cart, {...item, quantity: 1, total: item.price}]);
            } else {
                setCart(cart.map(cartItem => cartItem.id === item.id ? {...cartItem, quantity: cartItem.quantity + 1, total: cartItem.price * (cartItem.quantity + 1)} : cartItem));
            }
        }

        function setQuantity(itemId, newQuantity) {
            setCart(cart.map(cartItem => 
                cartItem.id === itemId 
                    ? {...cartItem, quantity: newQuantity, total: cartItem.price * newQuantity} 
                    : cartItem
            ));
        }

        function removeItemFromCart(itemId) {
            setCart(cart.filter(cartItem => cartItem.id !== itemId));
        }

        function clearCart() {
            setCart([]);
        }

        function getTotalPrice() {
            return cart.reduce((total, item) => total + item.total, 0);
        }

    return (
        <CartContext.Provider value={{cart, addItemToCart, setQuantity, removeItemFromCart, clearCart, getTotalPrice}}>
            {children}
        </CartContext.Provider>
    );
}