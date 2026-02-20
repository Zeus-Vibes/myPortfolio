import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, socialLinks } from '../constants/data';
import { Github, Linkedin, Mail, X } from 'lucide-react';

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail };

const Navbar = () => {
    const [active, setActive] = useState('hero');
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Glass effect only after scrolling past hero (100vh)
            setScrolled(window.scrollY > window.innerHeight * 0.8);

            const sections = navLinks.map(l => document.getElementById(l.id));
            const scrollPos = window.scrollY + 200;
            for (let i = sections.length - 1; i >= 0; i--) {
                if (sections[i] && sections[i].offsetTop <= scrollPos) {
                    setActive(navLinks[i].id);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const handleClick = (id) => {
        setMenuOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <header className={`header ${scrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <a href="#hero" className="header-logo" onClick={(e) => { e.preventDefault(); handleClick('hero'); }}>
                        Him<span className="logo-accent">.</span>
                    </a>

                    <nav className="nav-links">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleClick(link.id)}
                                className={active === link.id ? 'active' : ''}
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>

                    <button
                        className={`hamburger ${menuOpen ? 'active' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </header>

            {/* 3D Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        className="mobile-nav open"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Close button */}
                        <motion.button
                            className="mobile-nav-close"
                            onClick={() => setMenuOpen(false)}
                            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        >
                            <X size={20} />
                        </motion.button>

                        <div className="mobile-nav-inner">
                            {/* Brand */}
                            <motion.div
                                className="mobile-nav-brand"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                            >
                                Him<span className="accent">.</span>
                            </motion.div>

                            {/* Nav links with stagger */}
                            {navLinks.map((link, i) => (
                                <motion.button
                                    key={link.id}
                                    className={`mobile-nav-link ${active === link.id ? 'active' : ''}`}
                                    onClick={() => handleClick(link.id)}
                                    initial={{ opacity: 0, y: 40, rotateX: -15 }}
                                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                    transition={{
                                        delay: 0.15 + i * 0.06,
                                        duration: 0.5,
                                        ease: [0.34, 1.56, 0.64, 1],
                                    }}
                                >
                                    {link.label}
                                </motion.button>
                            ))}

                            {/* Social links */}
                            <motion.div
                                className="mobile-nav-social"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7, duration: 0.5 }}
                            >
                                {socialLinks.map((link) => {
                                    const Icon = iconMap[link.icon];
                                    return (
                                        <a
                                            key={link.label}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={link.label}
                                        >
                                            <Icon size={18} />
                                        </a>
                                    );
                                })}
                            </motion.div>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
