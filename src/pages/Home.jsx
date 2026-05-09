import React from 'react';
import './Home.css';
import { featuredProducts } from '../data/productsData';  

function Home({ setCurrentPage, setSelectedProduct }) {

  const shopNow = () => {
    setCurrentPage('products');
  };

  const viewProduct = (product) => {
    setSelectedProduct(product);
    setCurrentPage('productdetails');
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <h1>Welcome to ShopStore</h1>
          <p>Discover amazing products at unbeatable prices!</p>
          <button className="btn btn-primary" onClick={shopNow}>
            Shop Now
          </button>
        </div>
      </section>

      <section className="featured">
        <div className="container">
          <h2>Featured Products</h2>
          <div className="featured-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="featured-card card">
                <div className="featured-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => viewProduct(product)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🔄</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;