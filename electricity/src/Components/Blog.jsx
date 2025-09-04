import React from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Navbar from "./Navbar";
import "./Style.css";

const Blog = () => {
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
    {
      title: "Maintaining Your Electrical Systems",
      desc: "Best practices to ensure your electrical systems run smoothly.",
      img: "https://images.squarespace-cdn.com/content/v1/5aefa283365f02aa88b4eab5/1586740029588-8T0SRIQXFAGTS1MYGXTG/electricalmaintenancegear",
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
            Our Blog
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Stay updated with the latest in electrical safety, technology, and trends.
          </motion.p>
        </div>
      </motion.section>

      <section className="blog-section">
        <div className="container">
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Latest <span>Posts</span>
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

export default Blog;