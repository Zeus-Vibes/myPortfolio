import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { educationData } from '../constants/data';

const Education = () => {
    return (
        <SectionWrapper id="education">
            <div className="section-header">
                <span className="section-label">Trajectory</span>
                <h2 className="section-title">Academic Foundation</h2>
                <p>A journey of persistent learning and academic excellence at esteemed institutions.</p>
            </div>

            <div className="education-timeline">
                {educationData.map((item, i) => (
                    <motion.div
                        key={i}
                        className="education-item"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15, duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
                    >
                        <div className="education-year">{item.duration}</div>
                        <div className="education-details">
                            <h4>{item.degree}</h4>
                            <p>{item.institution}</p>
                            <p style={{ marginTop: '4px', fontStyle: 'italic', fontSize: '0.8rem' }}>{item.details}</p>
                            <div className="education-badge">Verified</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Education;
