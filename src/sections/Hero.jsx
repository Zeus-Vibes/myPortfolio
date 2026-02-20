import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { heroData } from '../constants/data';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = heroData.frameCount;

const roles = [
    'Final-Year BCA Student',
    'Chess Champion 2025',
    'Full-Stack Developer',
    'Data Science Enthusiast',
    'Competitive Athlete',
];

const Hero = () => {
    const canvasRef = useRef(null);
    const sectionRef = useRef(null);
    const imagesRef = useRef([]);
    const frameObjRef = useRef({ frame: 0 });
    const [loaded, setLoaded] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);

    // Typewriter
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout;
        if (!isDeleting && displayed.length < currentRole.length) {
            timeout = setTimeout(() => setDisplayed(currentRole.slice(0, displayed.length + 1)), 80);
        } else if (!isDeleting && displayed.length === currentRole.length) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayed.length > 0) {
            timeout = setTimeout(() => setDisplayed(currentRole.slice(0, displayed.length - 1)), 40);
        } else if (isDeleting && displayed.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }
        return () => clearTimeout(timeout);
    }, [displayed, isDeleting, roleIndex]);

    // Preload frames
    useEffect(() => {
        let count = 0;
        const images = [];
        for (let i = 1; i <= TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = `${heroData.frameBasePath}${String(i).padStart(3, '0')}.jpg`;
            img.onload = () => {
                count++;
                setLoadProgress(Math.round((count / TOTAL_FRAMES) * 100));
                if (count === TOTAL_FRAMES) setLoaded(true);
            };
            images.push(img);
        }
        imagesRef.current = images;
    }, []);

    const drawFrame = useCallback((index) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        // Enable image smoothing to avoid pixelation
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        const idx = Math.min(Math.max(Math.round(index), 0), TOTAL_FRAMES - 1);
        const img = imagesRef.current[idx];
        if (!img || !img.complete) return;

        const dpr = window.devicePixelRatio || 1;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        canvas.width = vw * dpr;
        canvas.height = vh * dpr;
        ctx.scale(dpr, dpr);

        // Re-enable after scale
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        const imgR = img.naturalWidth / img.naturalHeight;
        const canR = vw / vh;
        let dW, dH, dX, dY;
        if (canR > imgR) { dW = vw; dH = vw / imgR; dX = 0; dY = (vh - dH) / 2; }
        else { dH = vh; dW = vh * imgR; dX = (vw - dW) / 2; dY = 0; }

        ctx.clearRect(0, 0, vw, vh);
        ctx.drawImage(img, dX, dY, dW, dH);
    }, []);

    useEffect(() => {
        const handleResize = () => { if (loaded) drawFrame(frameObjRef.current.frame); };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [loaded, drawFrame]);

    useEffect(() => {
        if (!loaded) return;
        drawFrame(0);
        const ctx = gsap.context(() => {
            gsap.to(frameObjRef.current, {
                frame: TOTAL_FRAMES - 1,
                snap: 'frame',
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
                onUpdate: () => drawFrame(frameObjRef.current.frame),
            });
        }, sectionRef);
        return () => ctx.revert();
    }, [loaded, drawFrame]);

    const containerAnim = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.3 },
        },
    };

    const itemAnim = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
    };

    return (
        <section id="hero" ref={sectionRef} className="hero" style={{ height: '300vh' }}>
            <div className="hero-sticky">
                {/* Canvas */}
                <canvas
                    ref={canvasRef}
                    className="hero-canvas"
                    style={{ display: loaded ? 'block' : 'none' }}
                />

                {/* Overlays */}
                <div className="hero-overlay" />
                <div className="hero-glow" />
                <div className="hero-glow-secondary" />

                {/* Loading */}
                <AnimatePresence>
                    {!loaded && (
                        <motion.div
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8 }}
                            className="hero-loading"
                        >
                            <div className="loading-ring">
                                <svg viewBox="0 0 100 100">
                                    <circle className="bg-circle" cx="50" cy="50" r="42" />
                                    <circle
                                        className="progress-circle"
                                        cx="50" cy="50" r="42"
                                        strokeDasharray={`${2 * Math.PI * 42}`}
                                        strokeDashoffset={`${2 * Math.PI * 42 * (1 - loadProgress / 100)}`}
                                    />
                                </svg>
                                <div className="loading-percent">{loadProgress}%</div>
                            </div>
                            <p className="loading-text">Loading</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Text content */}
                <div className="hero-content">
                    <div className="container">
                        <motion.div
                            className="hero-text"
                            variants={containerAnim}
                            initial="hidden"
                            animate={loaded ? 'visible' : 'hidden'}
                        >
                            <motion.p className="hero-greeting" variants={itemAnim}>
                                Hello, I'm
                            </motion.p>

                            <motion.h1 className="hero-name" variants={itemAnim}>
                                Jadav <span className="highlight">Himesh</span>
                            </motion.h1>

                            <motion.p className="hero-tagline" variants={itemAnim}>
                                Not Your Average Coder.
                            </motion.p>

                            <motion.div className="hero-role-wrapper" variants={itemAnim}>
                                <span className="hero-role-typed">{displayed}</span>
                                <span className="hero-cursor">|</span>
                            </motion.div>

                            <motion.div className="hero-stats" variants={itemAnim}>
                                {[
                                    { num: '8.76', label: 'CGPA' },
                                    { num: '#3', label: 'Uni Rank' },
                                    { num: '5+', label: 'Medals' },
                                ].map((s) => (
                                    <div className="hero-stat" key={s.label}>
                                        <div className="stat-number">{s.num}</div>
                                        <div className="stat-label">{s.label}</div>
                                    </div>
                                ))}
                            </motion.div>

                            <motion.div className="hero-buttons" variants={itemAnim}>
                                <a href="#projects" className="btn-primary">View Projects</a>
                                <a href="#contact" className="btn-outline">Get In Touch</a>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    className="hero-scroll-hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: loaded ? 1 : 0 }}
                    transition={{ delay: 2, duration: 1 }}
                >
                    <div className="scroll-mouse" />
                    <span>Scroll</span>
                </motion.div>

                <div className="hero-bottom-fade" />
            </div>
        </section>
    );
};

export default Hero;
