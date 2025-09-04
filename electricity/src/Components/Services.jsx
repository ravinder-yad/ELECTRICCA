import React, { useState } from "react";
import { FaBuilding, FaBolt, FaIndustry, FaLightbulb, FaTools, FaPlug } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import "./Style.css";

const Services = () => {
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      id: 1,
      title: "Residential Services",
      icon: <FaBuilding size={60} />,
      desc: "Expert electrical installations and repairs for your home, ensuring safety and efficiency.",
    },
    {
      id: 2,
      title: "Commercial Services",
      icon: <FaBolt size={60} />,
      desc: "Reliable solutions for businesses, including lighting, wiring, and power systems.",
    },
    {
      id: 3,
      title: "Industrial Services",
      icon: <FaIndustry size={60} />,
      desc: "Heavy-duty electrical services for factories and large-scale operations.",
    },
    {
      id: 4,
      title: "Lighting Solutions",
      icon: <FaLightbulb size={60} />,
      desc: "Innovative lighting designs and installations for energy savings and ambiance.",
    },
    {
      id: 5,
      title: "Maintenance & Repairs",
      icon: <FaTools size={60} />,
      desc: "Prompt maintenance and repair services to keep your systems running smoothly.",
    },
    {
      id: 6,
      title: "Smart Home Integration",
      icon: <FaPlug size={60} />,
      desc: "Modern smart home setups for automation and convenience.",
    },
  ];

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
            Our Services
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Comprehensive electrical solutions tailored to your needs.
          </motion.p>
        </div>
      </motion.section>

      <section className="services-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Explore Our <span>Services</span>
          </motion.h2>
          <div className="services-grid">
            {services.map((service) => (
              <motion.div
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: service.id * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
                onHoverStart={() => setActiveService(service.id)}
                onHoverEnd={() => setActiveService(null)}
              >
                <div className={`icon ${activeService === service.id ? "active" : ""}`}>
                  {service.icon}
                </div>
                <h4>{service.title}</h4>
                <p>{service.desc}</p>
                <button className="btn-primary">Learn More</button>
              </motion.div>
            ))}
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

export default Services;