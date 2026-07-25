import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Productcard from './components/Productcard'
import products from './data/products'
import SearchBar from "./components/SearchBar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";  
import ProductDetails from "./pages/ProductDetails";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const addToCart = (item) => {
  setCartItems([...cartItems, item]);
  setCartCount(cartCount + 1);
};
 const removeFromCart = (id) => {
  const updatedCart = cartItems.filter((item) => item.id !== id);

  setCartItems(updatedCart);
  setCartCount(updatedCart.length);
};
  return (
    <>
   <Navbar cartCount={cartCount}/>
   <Routes>
       <Route
  path="/"
  element={
    <Home
      addToCart={addToCart}
      addToWishlist={(item) =>
        setWishlist([...wishlist, item])
      }
    />
  }
/>

<Route
  path="/products"
  element={
    <Products
      addToCart={addToCart}
      addToWishlist={(item) =>
        setWishlist([...wishlist, item])
      }
    />
  }
/>
<Route
  path="/cart"
  element={
    <Cart
      cartItems={cartItems}
      removeFromCart={removeFromCart}
    />
  }
/>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
    path="/product/:id"
    element={<ProductDetails />}/>
      </Routes>

  
    </>
  )
}

export default App
