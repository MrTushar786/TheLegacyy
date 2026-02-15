import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Instagram, Facebook, Calendar, Clock, CheckCircle } from 'lucide-react';
import { supabase } from '../utils/supabase';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    service: 'Classic Haircut',
    booking_date: '',
    booking_time: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: sbError } = await supabase
        .from('bookings')
        .insert([formData]);

      if (sbError) throw sbError;

      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting booking:', err);
      setError('Failed to submit booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="contact-page">
        <section className="contact-main">
          <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card"
              style={{ padding: '4rem', maxWidth: '600px', margin: '0 auto' }}
            >
              <CheckCircle size={80} color="#d4af37" style={{ marginBottom: '2rem' }} />
              <h2 className="serif">Booking Request Sent!</h2>
              <p style={{ color: 'var(--text-secondary)', margin: '1.5rem 0' }}>
                Thank you, {formData.full_name}. We have received your request for {formData.service} on {formData.booking_date} at {formData.booking_time}.
                Our team will contact you shortly to confirm.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn btn-primary">
                Make Another Booking
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="serif"
          >
            Get In <span className="accent">Touch</span>
          </motion.h1>
          <p>Book your appointment or visit our studio for a walk-in.</p>
        </div>
      </section>

      <section className="contact-main">
        <div className="container contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <h2>Visit Our Studio</h2>
            <p className="mb-4">Experience the art of grooming in a professional and relaxing environment. We recommend booking in advance, but walk-ins are always welcome.</p>

            <div className="info-list">
              <div className="info-item">
                <MapPin className="accent" />
                <div>
                  <h3>Location</h3>
                  <p>123 Grooming St, Style City, SC 54321</p>
                </div>
              </div>
              <div className="info-item">
                <Phone className="accent" />
                <div>
                  <h3>Phone</h3>
                  <p>+1 (555) BARBER-12</p>
                </div>
              </div>
              <div className="info-item">
                <Mail className="accent" />
                <div>
                  <h3>Email</h3>
                  <p>hello@thelegacybarber.com</p>
                </div>
              </div>
            </div>

            <div className="social-box">
              <h3>Follow Us</h3>
              <div className="social-icons">
                <a href="#"><Instagram /></a>
                <a href="#"><Facebook /></a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="booking-form glass-card"
          >
            <h2>Book Appointment</h2>
            {error && <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  placeholder="John Doe"
                  className="glass-input"
                  required
                  value={formData.full_name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    className="glass-input"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="(555) 000-0000"
                    className="glass-input"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="booking_date"
                    className="glass-input"
                    required
                    value={formData.booking_date}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label>Time</label>
                  <input
                    type="time"
                    name="booking_time"
                    className="glass-input"
                    required
                    value={formData.booking_time}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Service</label>
                <select
                  name="service"
                  className="glass-input"
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option>Classic Haircut</option>
                  <option>Beard Grooming</option>
                  <option>Hot Towel Shave</option>
                  <option>Premium Grooming</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message (Optional)</label>
                <textarea
                  name="message"
                  placeholder="Special requests..."
                  className="glass-input"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                {loading ? 'Sending...' : (
                  <>
                    <Send size={18} style={{ marginRight: '8px' }} />
                    Send Booking request
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="map-section">
        <div className="map-placeholder glass-card">
          <p>Interactive Map coming soon...</p>
        </div>
      </section>
    </div>
  );
}