import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, Calendar, Clock, CheckCircle, XCircle, AlertCircle, Scissors } from 'lucide-react';
import { supabase } from '../utils/supabase';
import './CheckStatus.css';

export default function CheckStatus() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [bookings, setBookings] = useState(null);
    const [error, setError] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        setError(null);
        setBookings(null);

        try {
            const { data, error: sbError } = await supabase
                .from('bookings')
                .select('*')
                .eq('email', email.trim().toLowerCase())
                .order('created_at', { ascending: false });

            if (sbError) throw sbError;

            if (data && data.length > 0) {
                setBookings(data);
            } else {
                setError("No bookings found for this email address.");
            }
        } catch (err) {
            console.error('Error fetching status:', err);
            setError("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status) => {
        const s = status?.toLowerCase();
        if (s === 'confirmed') return <CheckCircle className="status-icon confirmed" />;
        if (s === 'cancelled' || s === 'rejected') return <XCircle className="status-icon rejected" />;
        if (s === 'pending') return <Clock className="status-icon pending" />;
        return <AlertCircle className="status-icon" />;
    };

    const getStatusMessage = (status) => {
        const s = status?.toLowerCase();
        if (s === 'confirmed') return "Your booking has been accepted! See you soon.";
        if (s === 'cancelled' || s === 'rejected') return "This booking was declined or cancelled.";
        if (s === 'pending') return "We haven't reviewed your request yet. Please check back later.";
        if (s === 'completed') return "Thank you for visiting us! Hope you enjoyed the service.";
        return status;
    };

    return (
        <div className="status-page">
            <section className="page-header">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="serif"
                    >
                        Check <span className="accent">Booking Status</span>
                    </motion.h1>
                    <p>Enter the email address you used for booking to see your status.</p>
                </div>
            </section>

            <section className="status-search">
                <div className="container">
                    <div className="search-card glass-card">
                        <form onSubmit={handleSearch} className="status-form">
                            <div className="input-with-icon">
                                <Search size={20} className="search-icon" />
                                <input
                                    type="email"
                                    placeholder="Enter your email address..."
                                    className="glass-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? <Loader2 className="spin" /> : "Check Status"}
                            </button>
                        </form>
                    </div>

                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="status-error"
                            >
                                <AlertCircle size={20} />
                                <span>{error}</span>
                            </motion.div>
                        )}

                        {bookings && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="results-container"
                            >
                                <h2 className="serif results-title">Found {bookings.length} Booking(s)</h2>
                                <div className="bookings-v-list">
                                    {bookings.map((booking) => (
                                        <div key={booking.id} className="status-card-small glass-card">
                                            <div className="status-header-line">
                                                <div className="s-service">
                                                    <Scissors size={18} className="accent" />
                                                    <h3>{booking.service}</h3>
                                                </div>
                                                <div className={`status-tag ${booking.status?.toLowerCase()}`}>
                                                    {booking.status}
                                                </div>
                                            </div>

                                            <div className="s-details">
                                                <div className="s-item">
                                                    <Calendar size={16} />
                                                    <span>{booking.booking_date}</span>
                                                </div>
                                                <div className="s-item">
                                                    <Clock size={16} />
                                                    <span>{booking.booking_time}</span>
                                                </div>
                                            </div>

                                            <div className="status-info-box">
                                                {getStatusIcon(booking.status)}
                                                <p>{getStatusMessage(booking.status)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>
        </div>
    );
}
