import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';
import { cartTotal } from '../cart';

const Cart = ({ cartItems, onRemove, onQuantityChange }) => {
  const navigate = useNavigate();
  const totalPrice = cartTotal(cartItems);

  return (
    <div className="cart-container">
      <h2>سلة التسوق</h2>
      {cartItems.length === 0 ? (
        <p>السلة فارغة</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
              <div className="quantity-controls">
                <button
                  type="button"
                  aria-label="تقليل الكمية"
                  onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button
                  type="button"
                  aria-label="زيادة الكمية"
                  onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <span>{item.price} جنيه</span>
              <button type="button" className="remove-button" onClick={() => onRemove(item.id)}>
                حذف
              </button>
            </div>
          ))}
          <div className="total-price">الإجمالي: {totalPrice} جنيه</div>
          <button type="button" onClick={() => navigate('/checkout')}>
            إتمام الشراء
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
