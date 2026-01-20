// src/components/Contact.jsx
import React, { useState } from "react";

// Contact component for contact form
function Contact() {
  // useState for form fields
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  // useState for form submission status
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true); // Just show a thank you message
  }

  return (
    <section className="contact-section" id="contact">
      <h2 className="contact-title">Contact Us</h2>
      {submitted ? (
        <div>Thank you for contacting us, {form.name}!</div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send</button>
        </form>
      )}
    </section>
  );
}

export default Contact;
