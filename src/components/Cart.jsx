
import React from 'react';
import './Cart.css';

const Cart = ({ cartItems }) => {
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="cart-container">
      <h2>سلة التسوق</h2>
      {cartItems.length === 0 ? (
        <p>السلة فارغة</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div className="cart-item" key={index}>
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
              <span>{item.price} جنيه</span>
            </div>
          ))}
          <div className="total-price">الإجمالي: {totalPrice} جنيه</div>
          <button onClick={() => window.location.href = '/checkout'}>
            إتمام الشراء
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
