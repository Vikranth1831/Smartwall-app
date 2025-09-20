import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  // On app load, check if token exists and validate user session if needed
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      // Optionally decode token or fetch user info from backend
      // For simplicity, assuming token presence means logged in (you can extend)
      setUser({ token }); 
    }
  }, []);

  // Register a new user (calls backend, returns message, no login)
  const register = async ({ fullname, email, contact, password }) => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fullname, email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Registration failed");
      }
      return { success: true, message: "Registered successfully" };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  // Login user (calls backend, stores user and token if success)
  const login = async ({ email, password }) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid credentials");

      setUser(data.user);
      localStorage.setItem("token", data.token);
      return true;
    } catch (err) {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setCartItems([]);
    localStorage.removeItem("token");
  };

  // Cart management (unchanged - optional)
  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartItem = (id, newQty) => {
    setCartItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: newQty } : p))
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        cartItems,
        addToCart,
        updateCartItem,
        removeFromCart,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
