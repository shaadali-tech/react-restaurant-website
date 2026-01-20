// src/components/Specials.jsx
import React from "react";

// Specials component receives specials as props
function Specials({ specials }) {
  return (
    <section className="special-section" id="specials">
      <h2 className="special-title">Today's Specials</h2>
      <div className="special-list">
        {specials.map((dish, idx) => (
          <div className="special-card" key={idx}>
            <img src={dish.image} alt={dish.title} />
            <div className="menu-card-title">{dish.title}</div>
            <div className="menu-card-desc">{dish.description}</div>
            <div className="menu-card-price">${dish.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Specials;
