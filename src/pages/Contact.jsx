import React, { useState } from "react";
import Footer from "../components/Footer";

export default function Contact({ onBack }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks! We'll get back to you soon.");
  };

  return (
    <div style={{paddingBottom: '80px'}}>
      <header style={{padding: '28px 24px'}}>
        <button onClick={onBack} style={{background:'transparent',border:'none',color:'#fff',fontWeight:700,cursor:'pointer'}}>← Back</button>
      </header>

      <main style={{maxWidth: 900, margin: '24px auto', padding: '0 24px'}}>
        <h1>Contact Us</h1>
        <p>Have a question or want to collaborate? Drop us a message.</p>
        <form onSubmit={handleSubmit} style={{display:'grid',gap:12,marginTop:12}}>
          <input placeholder="Your name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} required />
          <input placeholder="Email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} required />
          <textarea placeholder="Message" value={form.message} onChange={(e)=>setForm({...form,message:e.target.value})} rows={6} required />
          <div>
            <button type="submit" style={{padding:'10px 18px', fontWeight:700}}>Send message</button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
