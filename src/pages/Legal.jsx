import React from 'react';
import './Legal.css';

function Legal({ onBack }) {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <button className="back-btn" onClick={onBack}>&larr; Back to Home</button>
        <h1 className="legal-title">Legal Information</h1>
        
        <section className="legal-section">
          <h2>Privacy Policy</h2>
          <p>
            This Privacy Policy describes how we collect, use, and handle your personal information when you use our services. 
            We are committed to protecting your privacy and ensuring your data is secure. 
            (You can update this section with your full Privacy Policy later).
          </p>
        </section>

        <section className="legal-section">
          <h2>Terms & Conditions</h2>
          <p>
            These Terms and Conditions outline the rules and regulations for the use of our website. 
            By accessing this website we assume you accept these terms and conditions. 
            (You can update this section with your full Terms & Conditions later).
          </p>
        </section>

        <section className="legal-section">
          <h2>Return & Refund</h2>
          <p>
            We stand behind our products. If you are not satisfied with your purchase, you may be eligible for a return or refund under specific conditions.
            (You can update this section with your full Return & Refund policy later).
          </p>
        </section>
      </div>
    </div>
  );
}

export default Legal;
