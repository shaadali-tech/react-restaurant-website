import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./styles.css";

// Menu items for Navbar (passed as props)
const menuItems = [
  { label: "Home", link: "#" },
  { label: "Menu", link: "#menu" },
  { label: "Specials", link: "#specials" },
  { label: "About", link: "#about" },
  { label: "Contact", link: "#contact" },
];

function App() {
  // useEffect for page load animation or log
  useEffect(() => {
    // Simple animation: fade in body (for beginners, just a log)
    console.log("Welcome to DelishBite!");
  }, []);

  return (
    <>
      {/* Navbar with menuItems as props */}
      <Navbar menuItems={menuItems} />
      {/* Main content (all sections) */}
      <Home />
      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
