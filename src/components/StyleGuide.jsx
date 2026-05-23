import React from 'react';
import './StyleGuide.css';

export default function StyleGuide(){
  return (
    <div className="styleguide reveal reveal-up" style={{padding:'28px'}}>
      <h2>Style Guide — Gen Z Theme</h2>
      <section style={{marginTop:12}}>
        <h3>Buttons</h3>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <button className="btn-accent">Primary</button>
          <button className="btn-ghost">Ghost</button>
          <button className="btn-accent pulse-on-hover">Pulse</button>
        </div>
      </section>

      <section style={{marginTop:12}}>
        <h3>Headings</h3>
        <div>
          <h1 style={{margin:0}}>H1 — Display</h1>
          <h2 style={{margin:0}}>H2 — Section</h2>
          <h3 style={{margin:0}}>H3 — Card</h3>
        </div>
      </section>
    </div>
  );
}
