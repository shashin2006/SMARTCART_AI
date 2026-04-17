import React from 'react';
import ProductCard from './ProductCard';

export default function SmartRecommendations({ recommendations, onAddToCart, trackClick, trackTimeSpent }) {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div className="recommendations-section">
      <h2 className="recommendations-title">Recommended For You</h2>
      <div className="products-grid">
        {recommendations.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={onAddToCart}
            trackClick={trackClick}
            trackTimeSpent={trackTimeSpent}
          />
        ))}
      </div>
    </div>
  );
}
