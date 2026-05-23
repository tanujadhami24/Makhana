import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <section id="about-us" className="about-us reveal reveal-up">
      <div className="about-us__content">
        <span className="about-us__eyebrow">Our Story</span>
        <h2 className="about-us__title">About Us</h2>
        <p className="about-us__text">
          We started with a simple idea: make every snack time healthier, tastier, and more
          joyful. Our makhana is handpicked, roasted to golden perfection, and flavored with
          care so that every bite feels premium and wholesome.
        </p>
        <p className="about-us__text">
          From small-scale families to festive gatherings, our makhana is crafted to be the
          perfect companion for sharing moments, celebrating traditions, and discovering a
          new kind of crunchy delight.
        </p>
      </div>

      <div className="about-us__cards reveal-stagger">
        <div className="about-us__card about-us__card--one">
          <h3>Handcrafted Quality</h3>
          <p>Freshly roasted and gently seasoned to preserve every natural flavor.</p>
        </div>
        <div className="about-us__card about-us__card--two">
          <h3>Trusted Ingredients</h3>
          <p>Only the best makhana, sourced responsibly, with no artificial nasties.</p>
        </div>
        <div className="about-us__card about-us__card--three">
          <h3>Everyday Joy</h3>
          <p>Healthy snacking made exciting for every crowd, every occasion, every mood.</p>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
