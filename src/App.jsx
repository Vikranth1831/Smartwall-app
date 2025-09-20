import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Hero from "./components/Hero";
import CategoryLinks from "./components/CategoryLinks";
import Products from "./pages/Products";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CartPage from "./pages/CartPage";
import ProfilePage from "./pages/ProfilePage";
import SearchPage from "./pages/SearchPage";
import ProductDetails from "./pages/ProductDetails";
import { CartProvider } from "./context/CartContext";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import TermAndConditions from "./pages/TermAndConditions";
import Shipping from "./pages/ShippingPolicy";
import Refund from "./pages/RefundPolicy";
import "./App.css";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  return (
    <CartProvider>
      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <Hero />
                <CategoryLinks
                  selected={selectedCategory}
                  onSelect={setSelectedCategory}
                />
                <Products selectedCategory={selectedCategory} />
              </main>
              <Footer />
              <ScrollToTopButton />
            </div>
          }
        />

        {/* Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Register */}
        <Route path="/register" element={<RegisterPage />} />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <CartPage />
              </main>
              <Footer />
            </div>
          }
        />

        {/* Search */}
        <Route
          path="/search"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <SearchPage />
              </main>
              <Footer />
            </div>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <ProfilePage />
              </main>
              <Footer />
            </div>
          }
        />

        {/* Product Details */}
        <Route
          path="/product/:id"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <ProductDetails />
              </main>
              <Footer />
            </div>
          }
        />

        {/* About */}
        <Route
          path="/about"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <About />
              </main>
              <Footer />
            </div>
          }
        />

        {/* Contact */}
        <Route
          path="/contact"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <Contact />
              </main>
              <Footer />
            </div>
          }
        />

        {/* Privacy Policy */}
        <Route
          path="/privacy-policy"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <Privacy />
              </main>
              <Footer />
            </div>
          }
        />

        {/* Terms and Conditions */}
        <Route
          path="/t&c"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <TermAndConditions />
              </main>
              <Footer />
            </div>
          }
        />

        {/* Shipping Policy */}
        <Route
          path="/shipping-policy"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <Shipping />
              </main>
              <Footer />
            </div>
          }
        />

        {/* Refund Policy */}
        <Route
          path="/refund-policy"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
              <main className="flex-grow">
                <Refund />
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </CartProvider>
  );
}
