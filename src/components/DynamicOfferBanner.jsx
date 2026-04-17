import React from 'react';

export default function DynamicOfferBanner({ offer }) {
  const visible = Boolean(offer);
  
  return (
    <div className={`offer-banner ${visible ? 'visible' : ''}`}>
      {offer || "Special Offer!"}
    </div>
  );
}
