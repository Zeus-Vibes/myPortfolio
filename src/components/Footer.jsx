import React from 'react';
import { socialLinks } from '../constants/data';
import { Github, Linkedin, Mail } from 'lucide-react';

const iconMap = { github: Github, linkedin: Linkedin, mail: Mail };

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-links">
                    {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((label) => (
                        <a
                            key={label}
                            href={`#${label.toLowerCase() === 'home' ? 'hero' : label.toLowerCase()}`}
                        >
                            {label}
                        </a>
                    ))}
                </div>

                <div className="footer-social">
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
                </div>

                <p className="footer-credit">
                    © {currentYear} Jadav Himesh. Made with <span className="heart">❤️</span> by Himesh Jadav
                </p>
            </div>
        </footer>
    );
};

export default Footer;
