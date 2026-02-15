import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scissors, Zap, Shield, Star, Clock, Calendar } from 'lucide-react';
import './Home.css';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const services = [
    { title: 'Classic Haircut', price: '$35', icon: <Scissors />, desc: 'Precision cutting tailored to your style.' },
    { title: 'Beard Grooming', price: '$25', icon: <Zap />, desc: 'Shape and trim for the perfect beard look.' },
    { title: 'Hot Towel Shave', price: '$45', icon: <Shield />, desc: 'Traditional razor shave with essential oils.' },
    { title: 'Hair Styling', price: '$20', icon: <Star />, desc: 'Professional finish for any occasion.' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <h4 className="hero-subtitle">ESTABLISHED 2024</h4>
            <h1 className="hero-title serif">
              Crafting <span className="accent">Confidence</span> <br />
              One Cut At A Time
            </h1>
            <p className="hero-description">
              Experience the pinnacle of men's grooming in a studio where tradition meets modern excellence.
            </p>
            <div className="hero-btns">
              <Link to="/contact" className="btn btn-primary">Book Your Session</Link>
              <Link to="/services" className="btn btn-outline">Explore Services</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro">
        <div className="container intro-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="intro-image"
          >
            <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800" alt="Barber Shop" className="rounded-img" />
            <div className="experience-badge">
              <span className="number">15+</span>
              <span className="text">Years of Mastery</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="intro-text"
          >
            <h2 className="serif">More Than Just A Haircut</h2>
            <p className="accent-p">We believe that a man's grooming is a reflection of his personality.</p>
            <p>Our artisans are dedicated to providing a personalized experience that goes beyond the mirror. From the moment you walk in, you'll be treated to premium service, complimentary drinks, and an atmosphere designed for relaxation.</p>
            <ul className="intro-features">
              <li><Clock size={18} className="accent" /> Professional & Timely</li>
              <li><Star size={18} className="accent" /> Expert Master Barbers</li>
              <li><Zap size={18} className="accent" /> Premium Products Only</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-title">
            <h2 className="serif">Our Premium <span className="accent">Services</span></h2>
            <p>Choose from our range of specialized grooming treatments.</p>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="services-grid"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="service-card glass-card"
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="service-footer">
                  <span className="price">{service.price}</span>
                  <Link to="/contact" className="book-link">Book Now</Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box glass-card">
            <h2 className="serif">Ready for a Transformation?</h2>
            <p>Join our elite clientele and experience the difference today.</p>
            <Link to="/contact" className="btn btn-primary">
              <Calendar size={20} style={{ marginRight: '8px' }} />
              Schedule Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}