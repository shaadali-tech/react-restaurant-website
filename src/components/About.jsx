// src/components/About.jsx
import React from "react";

// About component receives image and text as props
function About({ image, title, description }) {
  return (
    <section className="about-section" id="about">
      <img className="about-img" src={image} alt="About our restaurant" />
      <div className="about-content">
        <h2 className="about-title">{title}</h2>
        <p className="about-desc">{description}</p>
      </div>
    </section>
  );
}

export default About;
