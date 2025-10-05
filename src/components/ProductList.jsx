import React from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = ({ products, addToCart }) => {
  return (
    <div className="product-list-container">
      <h2 style={{ textAlign: 'center', margin: '2rem 0' }}>اللابتوبات المتاحة</h2>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
