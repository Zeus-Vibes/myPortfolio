import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { projectsData } from '../constants/data';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    return (
        <SectionWrapper id="projects">
            <div className="section-header">
                <span className="section-label">Works</span>
                <h2 className="section-title">Selected Projects</h2>
                <p>A showcase of technical solutions ranging from web platforms to interactive system programming.</p>
            </div>

            <div className="projects-grid">
                {projectsData.map((project, i) => (
                    <motion.div
                        key={project.title}
                        className="project-card glass-card"
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{
                            y: -10,
                            boxShadow: '0 30px 60px rgba(0, 0, 0, 0.5), 0 0 30px var(--brand-glow-soft)'
                        }}
                    >
                        <div className="project-card-body">
                            <div className="project-tags">
                                {project.techStack.map((tech) => (
                                    <span key={tech} className="project-tag">{tech}</span>
                                ))}
                            </div>
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                            <div className="project-actions">
                                {project.liveUrl && (
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-action-link">
                                        <ExternalLink size={16} /> Live Demo
                                    </a>
                                )}
                                <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="project-action-link">
                                    <Github size={16} /> Source Code
                                </a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Projects;
