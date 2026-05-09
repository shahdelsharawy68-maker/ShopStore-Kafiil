import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import LoginRegister from './pages/LoginRegister';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />;
      case 'products':
        return <Products setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} cart={cart} setCart={setCart} />;
      case 'productdetails':
        return <ProductDetails product={selectedProduct} setCurrentPage={setCurrentPage} cart={cart} setCart={setCart} />;
      case 'cart':
        return <Cart cart={cart} setCart={setCart} setCurrentPage={setCurrentPage} />;
      case 'login':
        return <LoginRegister setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />;
    }
  };

  return (
    <div className="App">
      <Navbar setCurrentPage={setCurrentPage} currentPage={currentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;