import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Shield, Star, Award, Users } from 'lucide-react';
import './About.css';

export default function About() {
  const stats = [
    { label: "Happy Clients", value: "2000+", icon: <Users /> },
    { label: "Master Barbers", value: "12", icon: <Scissors /> },
    { label: "Years Experience", value: "15", icon: <Award /> },
    { label: "Style Awards", value: "5", icon: <Star /> }
  ];

  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="serif"
          >
            Our <span className="accent">Story</span>
          </motion.h1>
          <p>The heritage of fine grooming since 2009.</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container about-grid">
          <div className="about-text">
            <h2 className="serif">Founded On Tradition, <br /> Built For The Future</h2>
            <p>The Legacy Barber Studio was born from a simple vision: to bring the sophistication of traditional barbering to the modern man. We believe that a haircut is more than just a service—it's a ritual of self-care and confidence.</p>
            <p>Every stroke of the blade and every snip of the scissors is executed with masterly precision. Our studio is designed to be your sanctuary, where you can unwind, enjoy a premium beverage, and leave looking your absolute best.</p>

            <div className="about-values">
              <div className="value-item">
                <Shield className="accent" />
                <div>
                  <h3>Quality Above All</h3>
                  <p>We use only the finest products from worldwide renowned brands.</p>
                </div>
              </div>
              <div className="value-item">
                <Scissors className="accent" />
                <div>
                  <h3>Masterly Precision</h3>
                  <p>Our barbers undergo rigorous training in both classic and contemporary styles.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-media">
            <div className="image-stack">
              <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800" alt="Barber work" className="img-main rounded-img" />
              <div className="experience-box glass-card">
                <span>EST.</span>
                <strong>2009</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
              viewport={{ once: true }}
              className="stat-card"
            >
              <div className="stat-icon">{stat.icon}</div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="team-cta">
        <div className="container">
          <div className="cta-content glass-card">
            <h2 className="serif">Experience The Legacy</h2>
            <p>Our chairs are waiting. Book your session today and join our community of well-groomed gentlemen.</p>
            <button className="btn btn-primary">Meet Our Barbers</button>
          </div>
        </div>
      </section>
    </div>
  );
}