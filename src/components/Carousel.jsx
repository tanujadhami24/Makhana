import React, { useState, useEffect } from "react";
import "./Carousel.css";

import img1 from "../assets/carousel/img1.jpg";
import img2 from "../assets/carousel/img2.jpg";
import img3 from "../assets/carousel/img3.jpg";

function Carousel({ onShopClick }) {
  const images = [img1, img2, img3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className="carousel">
      <div className="carousel-overlay">
        <div className="carousel-copy">
          <span className="eyebrow">Snack smarter</span>
          <h1>Glow up your snack game.</h1>
          <p>Fresh, crunchy makhana made for the hustle, the hangouts, and the health flex.</p>
          <button className="carousel-cta" onClick={onShopClick}>Shop the vibe</button>
        </div>
      </div>

      <button className="prev" onClick={prevSlide}>‹</button>
      <img src={images[current]} className="carousel-img" alt="carousel slide" />
      <button className="next" onClick={nextSlide}>›</button>
    </div>
  );
}

export default Carousel;