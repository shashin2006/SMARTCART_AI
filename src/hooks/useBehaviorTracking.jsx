import { useState, useEffect, useRef } from 'react';

export function useBehaviorTracking() {
  const [behaviorData, setBehaviorData] = useState({});
  const [lastActivity, setLastActivity] = useState(Date.now());
  const idleThreshold = 30000; // 30 seconds

  // Track global activity for idle detection
  useEffect(() => {
    const handleActivity = () => setLastActivity(Date.now());
    
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('scroll', handleActivity);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('scroll', handleActivity);
    };
  }, []);

  const trackClick = (productId) => {
    setBehaviorData(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        clicks: (prev[productId]?.clicks || 0) + 1,
        timeSpent: prev[productId]?.timeSpent || 0,
        addedToCart: prev[productId]?.addedToCart || false
      }
    }));
  };

  const trackAddToCart = (productId) => {
    setBehaviorData(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        clicks: prev[productId]?.clicks || 0,
        timeSpent: prev[productId]?.timeSpent || 0,
        addedToCart: true
      }
    }));
  };

  const trackTimeSpent = (productId, timeIncrementMs) => {
    setBehaviorData(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        clicks: prev[productId]?.clicks || 0,
        timeSpent: (prev[productId]?.timeSpent || 0) + timeIncrementMs,
        addedToCart: prev[productId]?.addedToCart || false
      }
    }));
  };

  const isIdle = (Date.now() - lastActivity) > idleThreshold;

  return {
    behaviorData,
    trackClick,
    trackAddToCart,
    trackTimeSpent,
    isIdle
  };
}
