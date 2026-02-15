import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Instagram, Facebook, Twitter, Phone, MapPin, Clock } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <Scissors className="logo-icon" size={32} />
            <div className="logo-text">
              <span className="brand-name">THE LEGACY</span>
              <span className="brand-tag">BARBER STUDIO</span>
            </div>
          </Link>
          <p className="footer-desc">
            Premium grooming for the modern gentleman. Experience the art of traditional barbering with a modern touch.
          </p>
          <div className="social-links">
            <a href="#" className="social-link"><Instagram size={20} /></a>
            <a href="#" className="social-link"><Facebook size={20} /></a>
            <a href="#" className="social-link"><Twitter size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Booking</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>123 Grooming St, Style City</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <span>+1 (555) BARBER-12</span>
            </li>
            <li>
              <Clock size={18} className="contact-icon" />
              <span>Mon-Sat: 9am - 8pm</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} The Legacy Barber Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}