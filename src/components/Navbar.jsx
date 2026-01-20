// src/components/Navbar.jsx
import React from "react";

// Navbar component receives menuItems as props
function Navbar({ menuItems }) {
  return (
    <nav className="navbar">
      {/* Restaurant Logo/Name */}
      <div className="navbar-logo">DelishBite</div>
      {/* Menu links rendered from props */}
      <div className="navbar-menu">
        {menuItems.map((item, idx) => (
          <a key={idx} href={item.link}>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
