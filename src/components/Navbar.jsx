import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { title: 'Home', link: 'home' },
        { title: 'Skills', link: 'skills' },
        { title: 'Projects', link: 'projects' },
        { title: 'Achievements', link: 'achievements' },
        { title: 'Certifications', link: 'certifications' },
        { title: 'About', link: 'about' },
        { title: 'Contact', link: 'contact' },
    ];

    return (
        <motion.nav
            className={`fixed top-0 left-0 w-full z-50 flex justify-center py-4 transition-all duration-300 ${isScrolled ? 'top-2' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8 }}
        >
            <div
                className={`flex items-center gap-6 px-8 py-3 rounded-full transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md border border-white/10 shadow-lg shadow-orange-500/10' : 'bg-transparent'}`}
            >
                <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent cursor-pointer">
                    <Link to="home" smooth={true} duration={500}>
                        VG.
                    </Link>
                </span>
                <div className="hidden md:flex gap-5 items-center">
                    {navLinks.map((item, index) => (
                        <Link
                            key={index}
                            to={item.link}
                            smooth={true}
                            duration={500}
                            offset={-100}
                            className="relative text-xs font-medium text-gray-300 hover:text-white transition-colors cursor-pointer group uppercase tracking-wider"
                        >
                            {item.title}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-red-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}
                </div>
                <Link
                    to="contact"
                    smooth={true}
                    duration={500}
                    className="hidden md:block px-5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-red-600 rounded-full shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transform hover:scale-105 transition-all cursor-pointer"
                >
                    HIRE ME
                </Link>
            </div>
        </motion.nav>
    );
};

export default Navbar;
