import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

function Header({ className }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showMenu, setShowMenu] = useState(false); // Toggle menu on mobile

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setShowMenu(false); // Hide menu on resize to desktop
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className={`header ${className}`}>
      <div className="menu-container">
        <div className="logo">MIXED.</div>
        {isMobile && (
          <button className="hamburger" onClick={() => setShowMenu(!showMenu)}>
            &#9776;
          </button>
        )}
        
        <nav className={`nav ${isMobile ? 'mobile' : 'desktop'} ${showMenu ? 'show' : ''}`}>
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
          <NavLink to="/services" className="nav-link">Settings</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
        </nav>
        
      </div>
    </header>
  );
}

export default Header;