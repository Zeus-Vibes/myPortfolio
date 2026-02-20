import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { certificatesData } from '../constants/data';
import { Award } from 'lucide-react';

const Certificates = () => {
    return (
        <SectionWrapper id="certificates">
            <div className="section-header">
                <span className="section-label">Credentials</span>
                <h2 className="section-title">Professional Certifications</h2>
                <p>Validating technical expertise through specialized training and industry-recognized assessments.</p>
            </div>

            <div className="certificates-grid">
                {certificatesData.map((cert, i) => (
                    <motion.div
                        key={i}
                        className="certificate-card glass-card"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08, duration: 0.5 }}
                        whileHover={{
                            y: -5,
                            borderColor: 'var(--brand)',
                            background: 'var(--brand-glow-soft)',
                            boxShadow: '0 15px 30px rgba(255, 46, 46, 0.1)'
                        }}
                    >
                        <div className="certificate-icon-wrap">
                            <Award size={20} />
                        </div>
                        <div className="certificate-info">
                            <h4>{cert.title}</h4>
                            <p>{cert.issuer}</p>
                            {cert.year && <span className="cert-year">{cert.year}</span>}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Certificates;
