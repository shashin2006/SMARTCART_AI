import React from 'react';

export default function CartSidebar({ isOpen, setIsOpen, cartItems, onRemoveItem }) {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button className="close-cart" onClick={() => setIsOpen(false)}>&times;</button>
      </div>
      
      <div className="cart-items">
        {cartItems.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">${item.price.toFixed(2)} x {item.quantity}</div>
                <button className="remove-item" onClick={() => onRemoveItem(item.id)}>Remove</button>
              </div>
            </div>
          ))
        )}
      </div>

      {cartItems.length > 0 && (
        <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="add-to-cart-btn" style={{ width: '100%' }}>Checkout</button>
        </div>
      )}
    </div>
  );
}
