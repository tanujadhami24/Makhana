import React from "react";

function Contact({ onBack }) {
  return (
    <main className="page-shell page-contact">
      <div className="page-header">
        <button className="page-back-btn" onClick={onBack}>&larr; Back to Home</button>
        <div className="page-intro">
          <span className="eyebrow">Get in Touch</span>
          <h1>Join the snack squad.</h1>
          <p>Questions, collabs, or custom flavor requests? We got you.</p>
        </div>
      </div>

      <section className="contact-grid">
        <div className="contact-card contact-card--info">
          <h2>Need a bulk order?</h2>
          <p>Let us help you plan the perfect snack drop for your crew, event, or brand collab.</p>
          <ul>
            <li>Call: +91 98765 43210</li>
            <li>Email: hello@makhana.com</li>
          </ul>
        </div>

        <div className="contact-card contact-card--form">
          <h2>Quick message</h2>
          <p>Tell us what you want and we’ll get back in a flash.</p>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent! We will be in touch soon.'); onBack(); }}>
            <input type="text" name="name" placeholder="Your name" required />
            <input type="email" name="email" placeholder="Your email" required />
            <textarea name="message" rows="5" placeholder="What are you craving?" required />
            <button type="submit" className="contact-submit">Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
