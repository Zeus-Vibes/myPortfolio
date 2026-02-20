import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { beyondData } from '../constants/data';
import { Globe, Heart, Sparkles, Trophy, Target, Zap } from 'lucide-react';

const categories = [
    {
        key: 'hobbies',
        label: 'Passions & Pursuits',
        icon: Heart,
        color: '#ff2e2e',
        items: [
            { name: 'Chess', img: '/images/hobby-chess.png', desc: 'Strategy and foresight.' },
            { name: 'Taekwondo', img: '/images/hobby-martial-arts.png', desc: 'Discipline and power.' },
            { name: "Rubik's Cube", img: '/images/hobby-rubiks.png', desc: 'Logic and speed.' },
            { name: 'Competitive Coding', img: '/images/hobby-coding.png', desc: 'Efficiency and results.' },
        ]
    },
    {
        key: 'softSkills',
        label: 'Attributes',
        icon: Sparkles,
        color: '#fbbf24',
        items: beyondData.softSkills
    },
];

const BeyondAcademics = () => {
    return (
        <SectionWrapper id="beyond">
            <div className="section-header">
                <span className="section-label">Beyond Academics</span>
                <h2 className="section-title">A Holistic Performer</h2>
                <p>Developing the mindset and skills that lead to excellence, whether in front of a screen or on the field.</p>
            </div>

            <div className="beyond-content">
                {/* Hobbies Grid with Images */}
                <div className="hobbies-grid">
                    {categories[0].items.map((hobby, i) => (
                        <motion.div
                            key={hobby.name}
                            className="hobby-card glass-card"
                            initial={{ opacity: 0, y: 30, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: i * 0.12,
                                duration: 0.7,
                                ease: [0.34, 1.56, 0.64, 1]
                            }}
                        >
                            <div className="hobby-image-wrapper">
                                <img src={hobby.img} alt={hobby.name} className="hobby-image" />
                                <div className="hobby-overlay-gradient" />
                                <div className="hobby-info">
                                    <h4 className="hobby-name">{hobby.name}</h4>
                                    <p className="hobby-desc">{hobby.desc}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Core Attributes */}
                <div style={{ marginTop: '80px' }}>
                    <div className="attributes-header">
                        <Sparkles size={20} color="#fbbf24" strokeWidth={2.5} />
                        <h3>Core Mindset</h3>
                    </div>
                    <div className="beyond-tags">
                        {categories[1].items.map((skill, i) => (
                            <motion.span
                                key={skill}
                                className="beyond-tag"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 + i * 0.05 }}
                                whileHover={{
                                    y: -3,
                                    borderColor: 'var(--brand)',
                                    color: 'white',
                                    background: 'var(--brand-glow-soft)'
                                }}
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                .hobbies-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 24px;
                    max-width: 1000px;
                    margin: 0 auto;
                }
                .hobby-card {
                    padding: 0;
                    overflow: hidden;
                    border-radius: var(--radius-lg);
                    aspect-ratio: 16/10;
                    position: relative;
                }
                .hobby-image-wrapper {
                    width: 100%;
                    height: 100%;
                    position: relative;
                }
                .hobby-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .hobby-card:hover .hobby-image {
                    transform: scale(1.1);
                }
                .hobby-overlay-gradient {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.4) 50%, transparent 100%);
                }
                .hobby-info {
                    position: absolute;
                    bottom: 24px;
                    left: 24px;
                    right: 24px;
                    z-index: 1;
                }
                .hobby-name {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: white;
                    margin-bottom: 4px;
                }
                .hobby-desc {
                    font-size: 0.88rem;
                    color: var(--text-secondary);
                    font-style: italic;
                }
                .attributes-header {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    margin-bottom: 32px;
                }
                .attributes-header h3 {
                    font-size: 1.5rem;
                    font-family: var(--font-display);
                    color: var(--text-primary);
                }

                @media (max-width: 640px) {
                    .hobbies-grid { grid-template-columns: 1fr; }
                    .hobby-card { aspect-ratio: 4/3; }
                }
            `}</style>
        </SectionWrapper>
    );
};

export default BeyondAcademics;
