import React from 'react';
import './Products.css';
import { productsData } from '../data/productsData';

function Products({ setCurrentPage, setSelectedProduct, cart, setCart }) {
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const viewDetails = (product) => {
    setSelectedProduct(product);
    setCurrentPage('productdetails');
  };

  return (
    <div className="products-page">
      <div className="container">
        <h1 className="page-title">Products</h1>
        <div className="products-grid">
          {productsData.map(product => (
            <div key={product.id} className="product-card card">
              <div className="product-image">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-img"
                />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-category">{product.category}</p>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">${product.price}</span>
                  <div className="product-buttons">
                    <button 
                      className="btn btn-primary"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                    <button 
                      className="btn btn-outline"
                      onClick={() => viewDetails(product)}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;