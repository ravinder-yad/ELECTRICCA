import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaSun, FaMoon } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const menuVariants = {
    hidden: { opacity: 0, x: "100%" },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeInOut" } },
    exit: { opacity: 0, x: "100%", transition: { duration: 0.5, ease: "easeInOut" } },
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="navbar-left">
          <NavLink className="navbar-brand" to="/">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              ELECTRIC<span>CA</span>
            </motion.h1>
          </NavLink>
        </div>

        <div
          className={`navbar-toggle ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="navbar-center-mobile"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <ul className="navbar-menu">
                <li>
                  <NavLink to="/" className="nav-link" onClick={handleLinkClick}>
                    HOME
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" className="nav-link" onClick={handleLinkClick}>
                    ABOUT US
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/services" className="nav-link" onClick={handleLinkClick}>
                    SERVICES
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/testimonial" className="nav-link" onClick={handleLinkClick}>
                    TESTIMONIAL
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/blog" className="nav-link" onClick={handleLinkClick}>
                    BLOG
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/contact" className="nav-link" onClick={handleLinkClick}>
                    CONTACT US
                  </NavLink>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="navbar-center">
          <ul className="navbar-menu">
            <li>
              <NavLink to="/" className="nav-link" onClick={handleLinkClick}>
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="nav-link" onClick={handleLinkClick}>
                ABOUT US
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className="nav-link" onClick={handleLinkClick}>
                SERVICES
              </NavLink>
            </li>
            <li>
              <NavLink to="/testimonial" className="nav-link" onClick={handleLinkClick}>
                TESTIMONIAL
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" className="nav-link" onClick={handleLinkClick}>
                BLOG
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="nav-link" onClick={handleLinkClick}>
                CONTACT US
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="navbar-right">
          <button className="cta-button">FREE QUOTE</button>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;