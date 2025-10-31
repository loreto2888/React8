import { useState} from "react";
import { CartContext } from "./CartContext";
import {useUser} from "./useUser.jsx";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const { token } = useUser();

  const addToCart = (pizza) => {
    setCart(prev => {
      const found = prev.find(p => p.id === pizza.id);
      if (found) {
        return prev.map(p => p.id === pizza.id ? { ...p, cantidad: p.cantidad + 1 } : p);
      }
      return [...prev, { ...pizza, cantidad: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev
      .map(p => p.id === id ? { ...p, cantidad: p.cantidad + delta } : p)
      .filter(p => p.cantidad > 0)
    );
  };

  const total = cart.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  // Resetear el carrito y el total
  const resetCart = () => setCart([]);

  const checkout = async (cart) => {
    const checkoutResponse = await fetch("http://localhost:5000/api/checkouts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        cart: cart
      })
    })
    if (!checkoutResponse.ok) {
      console.log("Error en la respuesta de checkoutResponse", checkoutResponse);
      return null;
    }
    const checkoutResponseJson = await checkoutResponse.json();
    console.log("checkoutResponseJson", checkoutResponseJson);
    return checkoutResponseJson.message;
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, total, setCart, resetCart, checkout }}>
      {children}
    </CartContext.Provider>
  );
}
