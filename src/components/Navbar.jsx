import React, { useState } from 'react';
import './Navbar.css';

function Navbar({ setCurrentPage, currentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Products', page: 'products' },
    { name: 'Cart', page: 'cart' }
  ];

  const handleNavigation = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => handleNavigation('home')}>
          ShopStore
        </div>
        
        <div className="nav-links desktop-menu">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.page)}
              className={`nav-link ${currentPage === link.page ? 'active' : ''}`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => handleNavigation('login')}
            className={`nav-link login-btn ${currentPage === 'login' ? 'active' : ''}`}
          >
            Login / Register
          </button>
        </div>

        <div className="mobile-menu">
          <button 
            className="hamburger" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
          
          {isMenuOpen && (
            <div className="dropdown-menu">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavigation(link.page)}
                  className={`dropdown-link ${currentPage === link.page ? 'active' : ''}`}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => handleNavigation('login')}
                className={`dropdown-link login-dropdown ${currentPage === 'login' ? 'active' : ''}`}
              >
                Login / Register
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;