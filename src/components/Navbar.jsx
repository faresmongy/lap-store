import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">LAP STORE</div>
      <ul className="nav-links">
        <li><Link to="/">الرئيسية</Link></li>
        <li><Link to="/products">المنتجات</Link></li> {/* هنا الرابط */}
        <li><Link to="/about">من نحن</Link></li>
        <li><Link to="/contact">تواصل معنا</Link></li>
        <li><Link to="/cart">السلة</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
