import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import "./Style.css";

const Testimonial = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "John Doe",
      text: "Outstanding service! The team was professional, efficient, and solved our electrical issues quickly. Highly recommended!",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Jane Smith",
      text: "From start to finish, the experience was seamless. Great value and excellent workmanship.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Michael Brown",
      text: "Reliable and knowledgeable electricians. They upgraded our entire system without any hassle.",
      img: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      name: "Sarah Johnson",
      text: "The smart home integration was flawless. Our home is now more efficient and convenient!",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
  ];

  const handlePrevTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <Navbar />
      <motion.section
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Client Testimonials
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Hear what our satisfied clients have to say about our services.
          </motion.p>
        </div>
      </motion.section>

      <section className="testimonial-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            What Our <span>Clients Say</span>
          </motion.h2>
          <div className="underline"></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              className="testimonial-card"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              <div className="testimonial-img-box">
                <img
                  src={testimonials[currentTestimonial].img}
                  alt={testimonials[currentTestimonial].name}
                />
              </div>
              <div className="testimonial-content">
                <FaQuoteLeft className="quote-icon" />
                <p>{testimonials[currentTestimonial].text}</p>
                <h3>- {testimonials[currentTestimonial].name}</h3>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="testimonial-buttons">
            <button className="btn-arrow" onClick={handlePrevTestimonial}>
              <FaChevronLeft />
            </button>
            <button className="btn-arrow" onClick={handleNextTestimonial}>
              <FaChevronRight />
            </button>
          </div>
          <motion.div
            className="cta-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <button className="btn-primary">Get a Free Quote</button>
          </motion.div>
        </div>
      </section>
      
      <footer className="footer">
        <div className="container">
          <div className="footer-row">
            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/about">About Us</NavLink></li>
                <li><NavLink to="/services">Services</NavLink></li>
                <li><NavLink to="/blog">Blog</NavLink></li>
                <li><NavLink to="/contact">Contact</NavLink></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>Contact Info</h3>
              <p>123 Electric St, Power City</p>
              <p>Email: info@electricca.com</p>
              <p>Phone: +1 234 567 890</p>
            </div>
            <div className="footer-col">
              <h3>Follow Us</h3>
              <div className="social-icons">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaLinkedinIn /></a>
              </div>
              <form className="newsletter">
                <input type="email" placeholder="Subscribe to Newsletter" />
                <button type="submit" className="btn-primary">Subscribe</button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Electricca. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Testimonial;