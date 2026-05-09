import React, { useState } from 'react';
import './ProductDetails.css';

function ProductDetails({ product, setCurrentPage, cart, setCart }) {
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container">
        <p>Product not found</p>
        <button className="btn" onClick={() => setCurrentPage('products')}>
          Back to Products
        </button>
      </div>
    );
  }

  const addToCart = () => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: quantity }]);
    }
  };

  return (
    <div className="product-details-page">
      <div className="container">
        <button className="back-btn" onClick={() => setCurrentPage('products')}>
          ← Back
        </button>
        
        <div className="product-details-container card">
          <div className="product-details-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-details-info">
            <h1>{product.name}</h1>
            <p className="product-details-category">{product.category}</p>
            <p className="product-details-description">{product.description}</p>
            <div className="product-details-price">${product.price}</div>
            
            <div className="quantity-selector">
              <label>Quantity</label>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
            
            <button className="btn btn-primary" onClick={addToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;