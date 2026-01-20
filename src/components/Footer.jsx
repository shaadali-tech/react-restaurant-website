// src/components/Footer.jsx
import React from "react";

// Simple footer component
function Footer() {
  return (
    <footer className="footer">
      &copy; {new Date().getFullYear()} DelishBite. All rights reserved.
    </footer>
  );
}

export default Footer;
