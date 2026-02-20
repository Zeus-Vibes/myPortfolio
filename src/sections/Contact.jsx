import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { contactData } from '../constants/data';
import { Mail, Phone, Github, Linkedin } from 'lucide-react';

const contacts = [
    { icon: Phone, label: 'Phone', value: contactData.phone, href: `tel:${contactData.phone}` },
    { icon: Mail, label: 'Email', value: contactData.email, href: `mailto:${contactData.email}` },
    { icon: Github, label: 'GitHub', value: 'Himesh-Jadav', href: contactData.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'Himesh Jadav', href: contactData.linkedin },
];

const Contact = () => {
    return (
        <SectionWrapper id="contact">
            <div className="section-header">
                <span className="section-label">Get In Touch</span>
                <h2 className="section-title">Let's Create Something Together</h2>
                <p>Whether it's a project, a collaboration, or a conversation about tech and strategy — I'd love to connect.</p>
            </div>

            <div className="contact-grid">
                {contacts.map((contact, i) => {
                    const Icon = contact.icon;
                    return (
                        <motion.a
                            key={contact.label}
                            href={contact.href}
                            target={contact.href.startsWith('http') ? '_blank' : undefined}
                            rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="contact-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                        >
                            <div className="contact-icon">
                                <Icon size={22} />
                            </div>
                            <div className="contact-card-info">
                                <h4>{contact.label}</h4>
                                <p>{contact.value}</p>
                            </div>
                        </motion.a>
                    );
                })}
            </div>

            <motion.div
                className="contact-cta"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                <h3>Ready to Collaborate?</h3>
                <p>I'm always open to discussing new projects, creative ideas, or tech partnerships.</p>
                <div className="contact-cta-buttons">
                    <a href={`mailto:${contactData.email}?subject=Let's%20Collaborate!`} className="btn-primary">
                        <Mail size={16} /> Send an Email
                    </a>
                    <a href={contactData.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                        <Github size={16} /> View GitHub
                    </a>
                </div>
            </motion.div>
        </SectionWrapper>
    );
};

export default Contact;
