import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaBuilding, FaBolt, FaIndustry, FaLightbulb, FaTools, FaPlug } from "react-icons/fa";
import { FaQuoteLeft } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Style.css";

const Home = () => {
  const [activeService, setActiveService] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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
  ];

  const blogPosts = [
    {
      title: "5 Tips for Electrical Safety at Home",
      desc: "Learn essential tips to keep your family safe from electrical hazards.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTKyvPWOyMzBIpZDYbJUE8j1f5fX3RWhxhrg&s",
    },
    {
      title: "The Future of Smart Homes",
      desc: "Explore how smart technology is revolutionizing home electrical systems.",
      img: "https://media.licdn.com/dms/image/v2/D5612AQGsahHaeYOHnw/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1721170393620?e=2147483647&v=beta&t=zz_MyNJMbvo-9K4tE9590DmVvmPqVAiBISNTy00_fAE",
    },
    {
      title: "Energy-Efficient Lighting Guide",
      desc: "Discover ways to reduce your energy bills with modern lighting solutions.",
      img: "https://www.azocleantech.com/images/Article_Images/ImageForArticle_9_17292476272637561.jpg",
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
            Reliable Electrical Services
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Powering your world with expertise, safety, and innovation. Get professional solutions for all your electrical needs.
          </motion.p>
          <motion.button
            className="btn-primary hero-btn"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
          >
            Get Free Quote
          </motion.button>
        </div>
        <button className="hero-arrow hero-arrow-left" onClick={() => {}}>
          <FaChevronLeft />
        </button>
        <button className="hero-arrow hero-arrow-right" onClick={() => {}}>
          <FaChevronRight />
        </button>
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
            About <span>Us</span>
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
              <h3>Your Trusted Electrical Partner</h3>
              <p>
                With years of experience, we provide top-tier electrical services for residential, commercial, and industrial clients. Our team of certified experts ensures every project is completed with precision and care.
              </p>
              <p>
                We prioritize safety, efficiency, and customer satisfaction in everything we do. From simple repairs to complex installations, we're here to light up your life.
              </p>
              <button className="btn-primary">Learn More</button>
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
                alt="About Us"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Our <span>Services</span>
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
                <button className="btn-primary">Read More</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Client <span>Testimonials</span>
          </motion.h2>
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
        </div>
      </section>

      <section className="blog-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Latest <span>Blog</span>
          </motion.h2>
          <div className="blog-grid">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                className="blog-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <img src={post.img} alt={post.title} />
                <h4>{post.title}</h4>
                <p>{post.desc}</p>
                <button className="btn-primary">Read More</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Contact <span>Us</span>
          </motion.h2>
          <div className="contact-row">
            <motion.div
              className="contact-form"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <form>
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <input type="tel" placeholder="Phone Number" />
                <textarea placeholder="Your Message"></textarea>
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            </motion.div>
            <motion.div
              className="contact-map"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.999384766741!2d2.2922926156740637!3d48.858373079287804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fdeb9c6f3d1%3A0x2e9c4e1ffb98e9!2sEiffel%20Tower!5e0!3m2!1sen!2sin!4v1688900000000!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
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

export default Home;