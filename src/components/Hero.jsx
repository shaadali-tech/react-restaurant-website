// src/components/Hero.jsx
import React from "react";

// Hero component receives title, description, and image as props
function Hero({ title, description, image }) {
  return (
    <section className="hero" style={{ backgroundImage: `url(${image})` }}>
      <h1 className="hero-title">{title}</h1>
      <p className="hero-desc">{description}</p>
    </section>
  );
}

export default Hero;
