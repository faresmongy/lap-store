import React from 'react';

const Checkout = ({ cartItems, total }) => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Checkout</h2>
      {cartItems.length === 0 ? <p>Your cart is empty</p> : (
        <>
          {cartItems.map((item, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span>{item.name}</span>
              <span>{item.price} EGP</span>
            </div>
          ))}
          <h3>Total: {total} EGP</h3>
          <button style={{ backgroundColor: '#0d6efd', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '5px', cursor: 'pointer' }}>
            Pay Now
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
