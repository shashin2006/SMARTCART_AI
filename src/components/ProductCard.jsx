import React, { useRef, useEffect } from 'react';

export default function ProductCard({ product, onAddToCart, trackClick, trackTimeSpent }) {
  const hoverStartTime = useRef(null);

  const handleMouseEnter = () => {
    hoverStartTime.current = Date.now();
  };

  const handleMouseLeave = () => {
    if (hoverStartTime.current) {
      const timeSpent = Date.now() - hoverStartTime.current;
      trackTimeSpent(product.id, timeSpent);
      hoverStartTime.current = null;
    }
  };

  const handleClick = () => {
    trackClick(product.id);
  };

  const handleAddClick = (e) => {
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <div 
      className="product-card" 
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <button className="add-to-cart-btn" onClick={handleAddClick}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
