// src/pages/Home.jsx
import React from "react";
import Hero from "../components/Hero";
import Menu from "../components/Menu";
import Specials from "../components/Specials";
import About from "../components/About";
import Contact from "../components/Contact";

// Sample images from Unsplash/Pexels
const heroImg =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80";
const aboutImg =
  "https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&w=600&q=80";

// Sample menu dishes
const dishes = [
  {
    title: "Margherita Pizza",
    description: "Classic cheese & tomato pizza with fresh basil.",
    price: 8.99,
    type: "veg",
    image:
      "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&w=600&q=80",
  },
  {
    title: "Chicken Biryani",
    description: "Aromatic rice with tender chicken and spices.",
    price: 10.99,
    type: "non-veg",
    image:
      "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&w=600&q=80",
  },
  {
    title: "Paneer Tikka",
    description: "Grilled cottage cheese with spices.",
    price: 7.99,
    type: "veg",
    image:
      "https://images.pexels.com/photos/2232/vegetables-italian-pizza-restaurant.jpg?auto=compress&w=600&q=80",
  },
  {
    title: "Grilled Salmon",
    description: "Fresh salmon fillet with lemon butter.",
    price: 13.99,
    type: "non-veg",
    image:
      "https://images.pexels.com/photos/46239/salmon-dish-food-meal-46239.jpeg?auto=compress&w=600&q=80",
  },
  {
    title: "Veggie Burger",
    description: "Healthy burger with fresh veggies and cheese.",
    price: 6.99,
    type: "veg",
    image:
      "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&w=600&q=80",
  },
  {
    title: "Butter Chicken",
    description: "Creamy tomato chicken curry.",
    price: 11.99,
    type: "non-veg",
    image:
      "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&w=600&q=80",
  },
];

// Sample specials
const specials = [
  {
    title: "Chef’s Special Pasta",
    description: "Homemade pasta with secret sauce.",
    price: 12.99,
    image:
      "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&w=600&q=80",
  },
  {
    title: "Signature Dessert",
    description: "A sweet treat to end your meal.",
    price: 5.99,
    image:
      "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&w=600&q=80",
  },
];

function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        title="Welcome to DelishBite"
        description="Experience the best food in town. Fresh, delicious, and made with love!"
        image={heroImg}
      />
      {/* Menu Section */}
      <Menu dishes={dishes} />
      {/* Specials Section */}
      <Specials specials={specials} />
      {/* About Section */}
      <About
        image={aboutImg}
        title="About DelishBite"
        description="DelishBite is a family-owned restaurant serving fresh and tasty dishes. Our chefs use the best ingredients to create memorable meals for you and your loved ones."
      />
      {/* Contact Section */}
      <Contact />
    </>
  );
}

export default Home;
