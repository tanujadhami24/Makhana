import React, { useEffect, useRef, useState } from "react";
import "./FlavorHighlights.css";

import pinkSaltImg from "../assets/flavors/pink-salt.jpg";
import honeyChilliImg from "../assets/flavors/honey-chilli.jpg";
import cheeseHerbsImg from "../assets/flavors/cheese-herbs.jpg";
import creamOnionImg from "../assets/flavors/cream-onion.jpg";

const flavors = [
  {
    title: "Pink Salt",
    description: "Classic Himalayan Pink Salt roasted to perfection.",
    image: pinkSaltImg,
  },
  {
    title: "Honey Chilli",
    description: "Sweet and spicy kick that keeps you wanting more.",
    image: honeyChilliImg,
  },
  {
    title: "Cheese & Herbs",
    description: "Bold, cheesy flavor with a hint of aromatic herbs.",
    image: cheeseHerbsImg,
  },
  {
    title: "Cream & Onion",
    description: "Rich and savory for a smooth snack experience.",
    image: creamOnionImg,
  },
];

function FlavorHighlights({ onFlavorClick }) {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const totalDistance = windowHeight + rect.height;
      const currentDistance = windowHeight - rect.top;

      let progress = currentDistance / totalDistance;
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
      rafRef.current = null;
    };

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Call once on mount to set initial state

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const getCardStyle = (index) => {
    // Stagger the animation slightly for each card so they don't move rigidly together
    const stagger = index * 0.04;
    const p = Math.max(0, scrollProgress - stagger);

    let translateX = 0;
    let opacity = 1;

    // The cards are visible and centered between roughly 0.4 and 0.6 progress
    // Before 0.4: Enter from right (slower, takes more scrolling)
    // After 0.6: Exit to left
    if (p < 0.4) {
      const ratio = (0.4 - p) / 0.4; // Goes from 1 down to 0
      translateX = ratio * 100; // Start at 100vw (right), move to 0
      opacity = 1 - ratio; // Start at 0 opacity, fade to 1
    } else if (p > 0.6) {
      const ratio = (p - 0.6) / 0.4; // Goes from 0 up to 1
      translateX = -ratio * 100; // Start at 0, move to -100vw (left)
      opacity = 1 - ratio; // Fade out
    }

    return {
      transform: `translate3d(${translateX}vw, 0, 0)`,
      opacity: Math.max(0, opacity),
    };
  };

  return (
    <section className="flavor-highlights reveal reveal-up" ref={sectionRef}>
      <div className="flavor-highlights__intro">
        <p className="flavor-highlights__eyebrow">Fresh N'Tasty!</p>
        <h2 className="flavor-highlights__title">Our Flavors</h2>
        <p className="flavor-highlights__subtitle">
          Discover our 4 premium flavors that everyone loves.
        </p>
      </div>

      <div className="flavor-highlights__grid reveal-stagger">
        {flavors.map((flavor, index) => (
          <div key={flavor.title} style={getCardStyle(index)}>
            <article
              className="flavor-card"
            >
              <div className="flavor-card__image-wrapper">
                <img
                  src={flavor.image}
                  alt={flavor.title}
                  className="flavor-card__image"
                />
              </div>
              <div className="flavor-card__body">
                <h3>{flavor.title}</h3>
                <p>{flavor.description}</p>
              </div>
            </article>
          </div>
        ))}
      </div>

      <div className="flavor-highlights__actions">
        <button className="flavor-highlights__discover-btn" onClick={onFlavorClick}>
          Discover our more flavours <span>→</span>
        </button>
      </div>
    </section>
  );
}

export default FlavorHighlights;
