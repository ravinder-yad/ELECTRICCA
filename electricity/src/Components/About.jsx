import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Navbar from "./Navbar";

import "./Style.css";

const About = () => {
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
            About Electricca
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Your trusted partner for innovative and reliable electrical solutions.
          </motion.p>
        </div>
      </motion.section>

      <section className="about-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Our <span>Story</span>
          </motion.h2>
          <div className="underline"></div>
          <div className="about-row">
            <motion.div
              className="about-left"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3>Who We Are</h3>
              <p>
                Electricca is a leading electrical service provider with over 15 years of experience. Our mission is to deliver safe, efficient, and innovative electrical solutions for homes, businesses, and industries. We use cutting-edge technology and eco-friendly practices to ensure quality and sustainability.
              </p>
              <p>
                Our team of certified electricians is dedicated to customer satisfaction, handling everything from simple repairs to complex installations with precision and care. We strive to light up your world responsibly.
              </p>
              <button className="btn-primary">Contact Us</button>
            </motion.div>
            <motion.div
              className="about-right"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://themewagon.github.io/electricca/images/about-img.png"
                alt="Our Team"
              />
            </motion.div>
          </div>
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

export default About;