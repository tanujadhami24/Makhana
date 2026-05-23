import React, { useState, useEffect } from "react";
import "./Carousel.css";

import img1 from "../assets/carousel/img1.jpg";
import img2 from "../assets/carousel/img2.jpg";
import img3 from "../assets/carousel/img3.jpg";

function Carousel() {
  const images = [img1, img2, img3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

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
    <div className="carousel reveal reveal-fade">
      <button className="prev" onClick={prevSlide}>‹</button>

      <div style={{position:'relative'}}>
        <img src={images[current]} className="carousel-img" alt="carousel slide" />
        <button
          className="carousel-cta pulse-on-hover"
          onClick={() => {
            const target = document.querySelector('.flavor-highlights');
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        >
          See Flavors
        </button>
      </div>

      <button className="next" onClick={nextSlide}>›</button>
    </div>
  );
}

export default Carousel;