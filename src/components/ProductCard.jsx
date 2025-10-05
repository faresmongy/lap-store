import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p><strong>السعر:</strong> {product.price} جنيه</p>
      <p><strong>المعالج:</strong> {product.cpu}</p>
      <p><strong>الذاكرة:</strong> {product.ram}</p>
      <p><strong>التخزين:</strong> {product.storage}</p>
      <p><strong>الشاشة:</strong> {product.screen}</p>
      <button onClick={() => addToCart(product)}>طلب عبر واتساب</button>
    </div>
  );
};

export default ProductCard;
