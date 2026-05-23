import React from 'react';
import cartImage from '../assets/makhana_premium_dark.png';
import './CustomizeBanner.css';

function CustomizeBanner({ onCustomizeClick }) {
  return (
    <div className="customize-banner">
      <div className="banner-content">
        <h2 className="banner-title">Customize your own new flavour with us</h2>
        <button className="banner-btn" onClick={onCustomizeClick}>click here</button>
      </div>
      <div className="banner-image-container">
        <img src={cartImage} alt="Premium Custom Makhana" className="banner-image" />
      </div>
    </div>
  );
}

export default CustomizeBanner;
