import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { achievementsData } from '../constants/data';

const Achievements = () => {
    return (
        <SectionWrapper id="achievements">
            <div className="section-header">
                <span className="section-label">Recognition</span>
                <h2 className="section-title">Milestones & Victories</h2>
                <p>Celebrating a legacy of competitive excellence across academics and sports.</p>
            </div>

            <div className="achievements-grid">
                {achievementsData.map((item, i) => (
                    <motion.div
                        key={i}
                        className="achievement-card glass-card"
                        initial={{ opacity: 0, y: 30, rotateX: -10 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
                        whileHover={{
                            y: -8,
                            scale: 1.02,
                            borderColor: 'var(--brand)',
                            background: 'var(--brand-glow-soft)',
                            boxShadow: '0 20px 40px rgba(255, 46, 46, 0.15)'
                        }}
                    >
                        <div className="achievement-header">
                            <span className="achievement-icon">{item.icon}</span>
                            <h4 className="achievement-title">{item.title}</h4>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span className="achievement-year" style={{ color: `var(--${item.medal})` }}>
                                {item.year}
                            </span>
                        </div>
                        <p className="achievement-desc">{item.description}</p>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Achievements;
