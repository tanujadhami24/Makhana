import React from "react";
import AboutUs from "../components/AboutUs";

function About({ onBack }) {
  return (
    <main className="page-shell page-about">
      <div className="page-header">
        <button className="page-back-btn" onClick={onBack}>&larr; Back to Home</button>
        <div className="page-intro">
          <span className="eyebrow">About the Crew</span>
          <h1>We turned healthy snacking into a vibe.</h1>
        </div>
      </div>
      <AboutUs />
    </main>
  );
}

export default About;
