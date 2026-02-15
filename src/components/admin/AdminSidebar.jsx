import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    CalendarCheck,
    Scissors,
    Users,
    Settings,
    LogOut,
    Menu,
    X,
    Bell
} from 'lucide-react';
import './AdminSidebar.css';

export default function AdminSidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
        { name: 'Bookings', icon: <CalendarCheck size={20} />, path: '/admin/bookings' },
        { name: 'Services', icon: <Scissors size={20} />, path: '/admin/services' },
        { name: 'Clients', icon: <Users size={20} />, path: '/admin/clients' },
        { name: 'Settings', icon: <Settings size={20} />, path: '/admin/settings' },
    ];

    return (
        <>
            <button className="admin-mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <div className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <Link to="/" className="sidebar-logo">
                        <Scissors className="accent" size={24} />
                        <span>LEGACY ADM</span>
                    </Link>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                            onClick={() => setIsOpen(false)}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <Link to="/" className="nav-item logout">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </Link>
                </div>
            </div>

            {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}
        </>
    );
}
