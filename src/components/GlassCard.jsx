import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hover = true }) => {
    return (
        <motion.div
            whileHover={hover ? { y: -4 } : {}}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={`glass-card ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
