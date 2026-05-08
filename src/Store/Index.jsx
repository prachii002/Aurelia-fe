import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [cart, setCart] = useState([]); 
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (error) {
                console.error("Failed to parse user from localStorage:", error);
                localStorage.removeItem("user");
            }
        }
    }, []);

    const login = (data) => {
        setUser(data);
        localStorage.setItem("user", JSON.stringify(data));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    // This function prevents duplicity
    const addToCart = (product) => {
        setCart((prev) => {
            const exists = prev.find((item) => item && item.id === product.id);
            if (exists) {
                console.log("Item already in cart");
                return prev; // Returns the same array (no changes)
            }
            return [product, ...prev]; 
        });
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

const updateQuantity = (id, amount) => {
    if(amount)
    setCart((prevCart) =>
        prevCart.map((item) =>
        item.id === id
            ? { ...item, quantity: Math.max(1, (item.quantity || 1) + amount) }
            : item
        )
    );
};
    return (
        <AuthContext.Provider 
            value={{  user, login,  logout,cart, setCart, wishlist, setWishlist,  addToCart, removeFromCart ,updateQuantity 
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};