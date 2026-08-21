import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hasSeenPopup, setHasSeenPopup] = useState(false);

  const addToCart = (item, selectedSize = null, selectedPrice = null) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(
        i => i.id === item.id && i.selectedSize === selectedSize
      );
      if (existingItem) {
        return prevCart.map(i =>
          i.id === item.id && i.selectedSize === selectedSize
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prevCart, { ...item, quantity: 1, selectedSize, price: selectedPrice || item.price }];
    });
  };

  const removeFromCart = (id, selectedSize) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === id && i.selectedSize === selectedSize);
      if (existingItem.quantity === 1) {
        return prevCart.filter(i => !(i.id === id && i.selectedSize === selectedSize));
      }
      return prevCart.map(i =>
        i.id === id && i.selectedSize === selectedSize
          ? { ...i, quantity: i.quantity - 1 }
          : i
      );
    });
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, isCartOpen, setIsCartOpen, hasSeenPopup, setHasSeenPopup }}>
      {children}
    </CartContext.Provider>
  );
};
