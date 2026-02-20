import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const SectionWrapper = ({ children, id, className = '' }) => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px',
    });

    return (
        <section id={id} ref={ref} className={className} style={{ position: 'relative' }}>
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="section-container"
            >
                {children}
            </motion.div>
        </section>
    );
};

export default SectionWrapper;
