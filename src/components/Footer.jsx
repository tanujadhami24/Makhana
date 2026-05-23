import React from 'react';
import './Footer.css';

function Footer({ setPage }) {
  const handleLegalClick = (e) => {
    e.preventDefault();
    if(setPage) setPage('legal');
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col footer-brand">
          <p className="footer-desc">
            We make snacks worth obsessing over. Wholesome, bold, and dangerously delicious, every pack is proof that guilt-free can still be addictive.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" aria-label="WhatsApp">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            </a>
          </div>
        </div>

        <div className="footer-col footer-links">
          <h3 className="footer-heading">Legal</h3>
          <ul className="footer-list">
            <li><a href="#legal" onClick={handleLegalClick}>Privacy Policy</a></li>
            <li><a href="#legal" onClick={handleLegalClick}>Terms & Conditions</a></li>
            <li><a href="#legal" onClick={handleLegalClick}>Return & Refund</a></li>
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h3 className="footer-heading">Contact Us</h3>
          <ul className="footer-list">
            <li>Call: +91 98765 43210</li>
            <li>Message: +91 98765 43210</li>
            <li>Email: hello@makhana.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026, Makhana Store. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
