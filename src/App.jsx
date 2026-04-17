import React, { useState, useEffect, useCallback } from 'react';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import SmartRecommendations from './components/SmartRecommendations';
import DynamicOfferBanner from './components/DynamicOfferBanner';
import ChatbotUI from './components/ChatbotUI';
import { useBehaviorTracking } from './hooks/useBehaviorTracking';
import productsData from './data/products.json';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [offer, setOffer] = useState('');
  const [triggerChatbot, setTriggerChatbot] = useState(false);

  const { behaviorData, trackClick, trackAddToCart, trackTimeSpent, isIdle } = useBehaviorTracking();

  // Real Backend API Call
  const sendBehaviorData = useCallback(async () => {
    // Prevent sending if no interactions or idle long time
    if (Object.keys(behaviorData).length === 0) return;
    
    // Convert behaviorData object to array format
    const behaviorsArray = Object.entries(behaviorData).map(([productId, data]) => ({
      productId,
      clicks: data.clicks,
      timeSpent: data.timeSpent / 1000, // Convert to seconds for backend
      addedToCart: data.addedToCart
    }));

    // If perfectly idle, simulate empty behaviors to trigger abandonment check
    const payloadBehaviors = isIdle ? [] : behaviorsArray;

    try {
      const response = await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: 'user-' + Math.random().toString(36).substring(7), // simulated user session 
          behaviors: payloadBehaviors 
        })
      });
      const result = await response.json();
      
      console.log('[API Response]', result);

      if (result.recommendations && result.recommendations.length > 0) {
        // Map backend IDs to actual frontend objects
        const recObjects = productsData.filter(p => result.recommendations.includes(p.id));
        if (recObjects.length > 0) setRecommendations(recObjects);
      }
      
      if (result.offer) setOffer(result.offer);
      if (result.triggerChatbot) setTriggerChatbot(true);
      
    } catch (err) {
      console.error('[API Error]', err);
    }
  }, [behaviorData, isIdle]);

  // Polling every 15 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      sendBehaviorData();
    }, 15000);

    return () => clearInterval(intervalId);
  }, [sendBehaviorData]);

  const handleAddToCart = (product) => {
    trackAddToCart(product.id);
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    // Trigger immediate backend evaluation on major events
    setTimeout(sendBehaviorData, 500);
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <DynamicOfferBanner offer={offer} />
      
      <div className={`app-container ${isCartOpen ? 'cart-open' : ''}`}>
        <main>
          <header className="header">
            <h1>SmartCart AI 🛍️</h1>
            <button className="cart-button" onClick={() => setIsCartOpen(!isCartOpen)}>
              Cart 
              {totalCartCount > 0 && <span className="cart-badge">{totalCartCount}</span>}
            </button>
          </header>

          <section>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem' }}>🔥</span> Trending Products
            </h2>
            <div className="products-grid">
              {productsData.slice(0, 6).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={handleAddToCart}
                  trackClick={trackClick}
                  trackTimeSpent={trackTimeSpent}
                />
              ))}
            </div>
          </section>

          <SmartRecommendations 
            recommendations={recommendations} 
            onAddToCart={handleAddToCart}
            trackClick={trackClick}
            trackTimeSpent={trackTimeSpent}
          />
        </main>
      </div>

      <CartSidebar 
        isOpen={isCartOpen} 
        setIsOpen={setIsCartOpen} 
        cartItems={cartItems} 
        onRemoveItem={handleRemoveItem}
      />
      
      <ChatbotUI triggerChatbot={triggerChatbot} />
    </>
  );
}

export default App;
