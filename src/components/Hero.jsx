import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black text-white">
            {/* Cinematic Background Gradient */}
            <div
                className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900 to-black z-0"
                style={{ transform: `translateY(${scrollY * 0.5}px)` }}
            />

            {/* Glass Overlay Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-orange-500 font-medium tracking-[0.2em] mb-4 uppercase text-sm md:text-base glow-text"
                >
                    Vanshika Gupta
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-5xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight leading-tight drop-shadow-2xl"
                >
                    Full-Stack <br className="md:hidden" />
                    <span className="bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">Developer</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl mb-10 leading-relaxed font-light"
                >
                    Transforming complex problems into scalable, high-performance web applications.
                    Specializing in modern frontend architectures and robust backend systems.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col md:flex-row gap-6 justify-center items-center"
                >
                    <Link
                        to="projects"
                        smooth={true}
                        duration={500}
                        className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-bold text-white shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.6)] transform hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-orange-400/20"
                    >
                        View Selected Works
                    </Link>
                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-medium text-white hover:bg-white/10 backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center gap-2 group"
                    >
                        Let's Talk
                        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 animate-bounce cursor-pointer flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest opacity-50">Scroll</span>
                <ChevronDown size={20} />
            </motion.div>
        </section>
    );
};

export default Hero;

