import React from "react";
import AboutUs from "../components/AboutUs";
import Footer from "../components/Footer";

export default function About({ onBack }) {
  return (
    <div>
      <header style={{padding: '28px 24px'}}>
        <button onClick={onBack} style={{background:'transparent',border:'none',color:'#fff',fontWeight:700,cursor:'pointer'}}>← Back</button>
      </header>
      <main>
        <AboutUs />
      </main>
      <Footer />
    </div>
  );
}
