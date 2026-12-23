import React from 'react';
import { cartTotal } from '../cart';
import { buildWhatsAppUrl } from '../whatsapp';

const Checkout = ({ cartItems }) => {
  const total = cartTotal(cartItems);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>إتمام الطلب</h2>
      {cartItems.length === 0 ? (
        <p>السلة فارغة</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}
            >
              <span>{item.name}</span>
              <span>
                {item.quantity} × {item.price} = {item.price * item.quantity} جنيه
              </span>
            </div>
          ))}
          <h3>الإجمالي: {total} جنيه</h3>
          <a
            href={buildWhatsAppUrl(cartItems, total)}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              backgroundColor: '#0d6efd',
              color: 'white',
              padding: '0.5rem 1rem',
              borderRadius: '5px',
              textDecoration: 'none',
            }}
          >
            أرسل الطلب على واتساب
          </a>
        </>
      )}
    </div>
  );
};

export default Checkout;
