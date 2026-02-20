import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { aboutData } from '../constants/data';

const About = () => {
    return (
        <SectionWrapper id="about">
            <div className="section-header">
                <span className="section-label">Identity</span>
                <h2 className="section-title">The Strategic Mindset</h2>
                <p>Merging the calculated precision of chess with the logical structure of software engineering.</p>
            </div>

            <motion.p
                className="about-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                {aboutData.objective}
            </motion.p>

            <div className="about-stats">
                {aboutData.stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        className="stat-card glass-card"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                        whileHover={{ y: -5, borderColor: 'var(--brand)', background: 'var(--brand-glow-soft)' }}
                    >
                        <div className="stat-value">
                            {stat.prefix}{stat.value}{stat.suffix}
                        </div>
                        <div className="stat-name">{stat.label}</div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default About;
