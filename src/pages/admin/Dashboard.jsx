import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    Calendar,
    TrendingUp,
    Clock,
    CheckCircle,
    XCircle,
    UserPlus,
    Settings,
    RefreshCw
} from 'lucide-react';
import { supabase } from '../../utils/supabase';
import './Dashboard.css';

export default function Dashboard() {
    const [stats, setStats] = useState([
        { label: 'Total Bookings', value: '0', icon: <Calendar />, color: '#d4af37', key: 'total' },
        { label: 'Pending Approval', value: '0', icon: <Clock />, color: '#f59e0b', key: 'pending' },
        { label: 'Completed', value: '0', icon: <CheckCircle />, color: '#10b981', key: 'completed' },
        { label: 'New Clients', value: '0', icon: <UserPlus />, color: '#3b82f6', key: 'clients' },
    ]);

    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            // Fetch stats
            const { data: allBookings, error: bError } = await supabase.from('bookings').select('status, full_name');
            if (bError) throw bError;

            const total = allBookings.length;
            const pending = allBookings.filter(b => b.status === 'pending').length;
            const completed = allBookings.filter(b => b.status === 'completed').length;
            const uniqueClients = new Set(allBookings.map(b => b.full_name)).size;

            setStats(prev => prev.map(s => {
                if (s.key === 'total') return { ...s, value: total.toString() };
                if (s.key === 'pending') return { ...s, value: pending.toString() };
                if (s.key === 'completed') return { ...s, value: completed.toString() };
                if (s.key === 'clients') return { ...s, value: uniqueClients.toString() };
                return s;
            }));

            // Fetch recent
            const { data: recent, error: rError } = await supabase
                .from('bookings')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(5);

            if (rError) throw rError;
            setRecentBookings(recent || []);

        } catch (err) {
            console.error('Error fetching dashboard data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="admin-page">
            <header className="admin-header">
                <div>
                    <h1>Dashboard Overview</h1>
                    <p>Welcome back! Here's what's happening today.</p>
                </div>
                <div className="admin-actions">
                    <button onClick={fetchData} className="btn btn-outline" style={{ marginRight: '1rem' }}>
                        <RefreshCw size={18} className={loading ? 'spin' : ''} />
                    </button>
                    <button className="btn btn-primary btn-sm">Download Report</button>
                </div>
            </header>

            <div className="stats-grid-admin">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="stat-card-admin glass-card"
                    >
                        <div className="stat-icon-admin" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                            {stat.icon}
                        </div>
                        <div className="stat-info-admin">
                            <h3>{stat.value}</h3>
                            <p>{stat.label}</p>
                        </div>
                        <div className="stat-trend-admin positive">
                            <TrendingUp size={16} />
                            <span>Healthy</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="admin-grid-main">
                <section className="recent-bookings-admin glass-card">
                    <div className="section-header-admin">
                        <h2>Recent Bookings</h2>
                        <button className="text-link">View All</button>
                    </div>
                    <div className="table-responsive-admin">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Client Name</th>
                                    <th>Service</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentBookings.map((booking, i) => (
                                    <tr key={booking.id}>
                                        <td className="booking-id">#{booking.id.split('-')[0]}</td>
                                        <td>
                                            <div className="client-info-cell">
                                                <div className="avatar-mini">{booking.full_name?.charAt(0)}</div>
                                                <span>{booking.full_name}</span>
                                            </div>
                                        </td>
                                        <td>{booking.service}</td>
                                        <td>{booking.booking_date}</td>
                                        <td>
                                            <span className={`status-badge ${booking.status?.toLowerCase()}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {recentBookings.length === 0 && (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No recent bookings</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="upcoming-schedule-admin glass-card">
                    <div className="section-header-admin">
                        <h2>Today's Studio Vibe</h2>
                        <RefreshCw size={18} />
                    </div>
                    <div className="schedule-list-admin">
                        <div className="schedule-item-admin active">
                            <div className="time-bar">Realtime</div>
                            <div className="event-info">
                                <h4>Supabase Connected</h4>
                                <p>Backend is live & ready.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
