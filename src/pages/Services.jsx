import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scissors, Zap, Shield, Star, Moon, Sun, Coffee, Music } from 'lucide-react';
import './Services.css';

export default function Services() {
    const categories = [
        {
            name: "Haircuts & Styling",
            icon: <Scissors />,
            items: [
                { name: "Executive Haircut", price: "$45", desc: "Precision cut with hair wash and styling." },
                { name: "Buzz Cut", price: "$25", desc: "Simple and clean clipper cut." },
                { name: "Senior Haircut", price: "$35", desc: "For our distinguished gentlemen 65+." },
                { name: "Kids Haircut", price: "$30", desc: "Style for the young gentlemen." }
            ]
        },
        {
            name: "Beard & Grooming",
            icon: <Zap />,
            items: [
                { name: "Beard Trim", price: "$20", desc: "Sculpting and shaping with line-up." },
                { name: "Hot Towel Shave", price: "$40", desc: "Relaxing traditional straight razor shave." },
                { name: "Head Shave", price: "$35", desc: "Full head razor shave with steam." },
                { name: "Moustache Trim", price: "$10", desc: "Keep it neat and stylized." }
            ]
        }
    ];

    const amenities = [
        { icon: <Coffee />, name: "Free Coffee & Drinks" },
        { icon: <Music />, name: "Premium Jazz Playlist" },
        { icon: <Sun />, name: "Premium Lighting" },
        { icon: <Moon />, name: "Relaxing Vibe" }
    ];

    return (
        <div className="services-page">
            <section className="page-header">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="serif"
                    >
                        Our <span className="accent">Menu</span>
                    </motion.h1>
                    <p>Meticulous attention to detail for the modern man.</p>
                </div>
            </section>

            <section className="menu-section">
                <div className="container">
                    <div className="menu-grid">
                        {categories.map((cat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="category-box"
                            >
                                <div className="category-header">
                                    <span className="cat-icon">{cat.icon}</span>
                                    <h2>{cat.name}</h2>
                                </div>
                                <div className="menu-items">
                                    {cat.items.map((item, i) => (
                                        <div key={i} className="menu-item-card glass-card">
                                            <div className="item-main">
                                                <h3>{item.name}</h3>
                                                <span className="item-price">{item.price}</span>
                                            </div>
                                            <p>{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="amenities">
                <div className="container">
                    <h2 className="serif text-center mb-5">The <span className="accent">Full Experience</span></h2>
                    <div className="amenities-grid">
                        {amenities.map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                className="amenity-card glass-card"
                            >
                                {item.icon}
                                <span>{item.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-minimal">
                <div className="container">
                    <h2>Ready for your best look yet?</h2>
                    <Link to="/contact" className="btn btn-primary">Book Appointment</Link>
                </div>
            </section>
        </div>
    );
}
