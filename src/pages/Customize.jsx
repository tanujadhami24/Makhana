import React, { useState } from 'react';
import './Customize.css';

function Customize({ onBack }) {
  const [formData, setFormData] = useState({
    occasion: '',
    name: '',
    email: '',
    flavor: '',
    details: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Customization details submitted:", formData);
    alert("Thank you! We will get back to you shortly.");
    onBack();
  };

  return (
    <div className="customize-page">
      <div className="customize-container">
        <h1 className="customize-title">connect here</h1>
        
        <form className="customize-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <select 
              name="occasion" 
              value={formData.occasion} 
              onChange={handleChange}
              required
            >
              <option value="" disabled>occasions</option>
              <option value="wedding">Wedding</option>
              <option value="party">Party / Event</option>
              <option value="corporate">Corporate Gifting</option>
              <option value="personal">Personal Customization</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="form-group">
            <input 
              type="text" 
              name="name" 
              placeholder="your name" 
              value={formData.name} 
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-group">
            <input 
              type="email" 
              name="email" 
              placeholder="email address" 
              value={formData.email} 
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-group">
            <select 
              name="flavor" 
              value={formData.flavor} 
              onChange={handleChange}
              required
            >
              <option value="" disabled>which flavour you want</option>
              <option value="peri-peri">Peri Peri</option>
              <option value="cheese-herb">Cheese & Herbs</option>
              <option value="himalayan-salt">Himalayan Salt & Pepper</option>
              <option value="caramel">Caramel Crunch</option>
              <option value="custom">Create my own!</option>
            </select>
          </div>

          <div className="form-group">
            <textarea 
              name="details" 
              placeholder="any other important information you want to add? (e.g. spice level, base ingredient, special instructions...)" 
              value={formData.details} 
              onChange={handleChange}
              rows="4"
            ></textarea>
          </div>
          
          <button type="submit" className="submit-btn">Send Request</button>
        </form>
      </div>
    </div>
  );
}

export default Customize;
