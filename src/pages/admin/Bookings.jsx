import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Filter,
    Plus,
    MoreVertical,
    Check,
    X,
    Calendar,
    User,
    Scissors,
    Trash2,
    RefreshCw
} from 'lucide-react';
import { supabase } from '../../utils/supabase';
import './Bookings.css';

export default function Bookings() {
    const [searchTerm, setSearchTerm] = useState('');
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const { data, error: sbError } = await supabase
                .from('bookings')
                .select('*')
                .order('booking_date', { ascending: false });

            if (sbError) throw sbError;
            setBookings(data || []);
        } catch (err) {
            console.error('Error fetching bookings:', err);
            setError('Failed to load bookings.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const updateStatus = async (id, newStatus) => {
        try {
            const { error: sbError } = await supabase
                .from('bookings')
                .update({ status: newStatus })
                .eq('id', id);

            if (sbError) throw sbError;
            setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
        } catch (err) {
            console.error('Error updating status:', err);
            alert('Failed to update status.');
        }
    };

    const deleteBooking = async (id) => {
        if (!window.confirm('Are you sure you want to delete this booking?')) return;
        try {
            const { error: sbError } = await supabase
                .from('bookings')
                .delete()
                .eq('id', id);

            if (sbError) throw sbError;
            setBookings(prev => prev.filter(b => b.id !== id));
        } catch (err) {
            console.error('Error deleting booking:', err);
            alert('Failed to delete booking.');
        }
    };

    const filteredBookings = bookings.filter(b =>
        b.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.service?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.id.includes(searchTerm)
    );

    return (
        <div className="admin-page">
            <header className="admin-header">
                <div>
                    <h1>Booking Management</h1>
                    <p>Total {filteredBookings.length} appointments found.</p>
                </div>
                <div className="admin-actions">
                    <button onClick={fetchBookings} className="btn btn-outline" style={{ marginRight: '1rem' }}>
                        <RefreshCw size={18} className={loading ? 'spin' : ''} />
                    </button>
                    <button className="btn btn-primary">
                        <Plus size={18} style={{ marginRight: '8px' }} />
                        New Booking
                    </button>
                </div>
            </header>

            <div className="filter-bar glass-card">
                <div className="search-box-admin">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search by client or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="filter-actions">
                    <button className="btn-filter"><Filter size={18} /> Filters</button>
                    <button className="btn-filter"><Calendar size={18} /> Date Range</button>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '50px' }}>Loading bookings...</div>
            ) : error ? (
                <div style={{ textAlign: 'center', padding: '50px', color: '#ef4444' }}>{error}</div>
            ) : filteredBookings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px', color: 'var(--text-secondary)' }}>No bookings found.</div>
            ) : (
                <div className="bookings-grid-list">
                    {filteredBookings.map((booking, i) => (
                        <motion.div
                            key={booking.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="booking-row-card glass-card"
                        >
                            <div className="booking-main-info">
                                <div className="booking-id-tag">#{booking.id.split('-')[0]}</div>
                                <div className="client-meta">
                                    <div className="avatar-med">{booking.full_name?.charAt(0)}</div>
                                    <div>
                                        <h3>{booking.full_name}</h3>
                                        <div className="sub-info">
                                            <User size={14} /> {booking.phone}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="booking-details">
                                <div className="detail-item">
                                    <Scissors size={14} className="accent" />
                                    <span>{booking.service}</span>
                                </div>
                                <div className="detail-item">
                                    <Calendar size={14} className="accent" />
                                    <span>{booking.booking_date} at {booking.booking_time}</span>
                                </div>
                            </div>

                            <div className="booking-status-section">
                                <span className={`status-badge ${booking.status?.toLowerCase()}`}>
                                    {booking.status}
                                </span>
                                <div className="booking-actions-row">
                                    {booking.status === 'pending' && (
                                        <>
                                            <button onClick={() => updateStatus(booking.id, 'confirmed')} className="action-btn accept" title="Confirm"><Check size={18} /></button>
                                            <button onClick={() => updateStatus(booking.id, 'cancelled')} className="action-btn decline" title="Decline"><X size={18} /></button>
                                        </>
                                    )}
                                    {booking.status === 'confirmed' && (
                                        <button onClick={() => updateStatus(booking.id, 'completed')} className="action-btn accept" title="Complete"><Check size={18} /></button>
                                    )}
                                    <button onClick={() => deleteBooking(booking.id)} className="action-btn decline" title="Delete"><Trash2 size={18} /></button>
                                    <button className="action-btn more"><MoreVertical size={18} /></button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
