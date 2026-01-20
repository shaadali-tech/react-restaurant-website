// src/components/Menu.jsx
import React, { useState, useEffect } from "react";

// Menu component receives dishes as props
function Menu({ dishes }) {
  // useState to manage filter (all, veg, non-veg)
  const [filter, setFilter] = useState("all");
  // useState to manage filtered dishes
  const [filteredDishes, setFilteredDishes] = useState(dishes);

  // useEffect to update filtered dishes when filter or dishes change
  useEffect(() => {
    if (filter === "all") {
      setFilteredDishes(dishes);
    } else {
      setFilteredDishes(dishes.filter((dish) => dish.type === filter));
    }
    // Log to console on filter change (for beginners)
    console.log(`Menu filter changed to: ${filter}`);
  }, [filter, dishes]);

  return (
    <section className="menu-section" id="menu">
      <h2 className="menu-title">Our Menu</h2>
      {/* Filter buttons */}
      <div className="menu-filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "veg" ? "active" : ""}
          onClick={() => setFilter("veg")}
        >
          Veg
        </button>
        <button
          className={filter === "non-veg" ? "active" : ""}
          onClick={() => setFilter("non-veg")}
        >
          Non-Veg
        </button>
      </div>
      {/* Render dishes using map() */}
      <div className="menu-list">
        {filteredDishes.map((dish, idx) => (
          <div className="menu-card" key={idx}>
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

export default Menu;
