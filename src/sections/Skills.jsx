import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { skillsData } from '../constants/data';

const Skills = () => {
    return (
        <SectionWrapper id="skills">
            <div className="section-header">
                <span className="section-label">Expertise</span>
                <h2 className="section-title">Technical Proficiency</h2>
                <p>A comprehensive toolkit built through academic rigor and hands-on project experience.</p>
            </div>

            <div className="skills-grid">
                {Object.entries(skillsData).map(([key, category], catIdx) => (
                    <motion.div
                        key={key}
                        className="skill-category glass-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: catIdx * 0.15, duration: 0.6 }}
                    >
                        <h3 className="skill-category-title">{category.label}</h3>
                        <div className="skill-bars">
                            {category.items.map((skill, i) => (
                                <div key={skill.name} className="skill-bar-wrapper">
                                    <div className="skill-bar-header">
                                        <span className="skill-bar-name">{skill.name}</span>
                                        <span className="skill-bar-percent">{skill.level}%</span>
                                    </div>
                                    <div className="skill-bar-track">
                                        <motion.div
                                            className="skill-bar-fill"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 1.2,
                                                delay: catIdx * 0.15 + i * 0.08,
                                                ease: [0.22, 1, 0.36, 1]
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Skills;
