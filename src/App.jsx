import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Spinner from "./components/Spinner";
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
  // useState for loading spinner
  const [loading, setLoading] = useState(true);

  // useEffect for page load animation or log
  useEffect(() => {
    // Show spinner for 1.5 seconds, then hide
    const timer = setTimeout(() => setLoading(false), 1500);
    console.log("Welcome to DelishBite!");
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    // Show spinner while loading
    return <Spinner />;
  }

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
