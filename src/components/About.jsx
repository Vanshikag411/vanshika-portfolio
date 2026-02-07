import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-neutral-900 text-white relative flex items-center justify-center">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                {/* Image / Visual */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative group"
                >
                    <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                    <div className="relative aspect-square bg-black rounded-lg overflow-hidden border border-white/10 flex items-center justify-center">
                        <img
                            src="/images/coding.jpg"
                            alt="Coding Setup"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        />
                    </div>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-bold mb-6 flex items-center gap-3">
                        <span className="w-12 h-1 bg-orange-500 rounded-full"></span>
                        About Me
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6 font-light">
                        I am a <strong className="text-white font-semibold">Full-Stack Developer</strong> based in Ghaziabad, India, driven by the challenge of transforming complex problems into elegant software solutions.
                    </p>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                        With a strong foundation in <span className="text-orange-400">Java</span> and modern web technologies like <span className="text-orange-400">React</span> and <span className="text-orange-400">Node.js</span>, I build applications that are not just functional, but performant and user-centric.
                        Currently, I'm refining my skills as a Computer Science undergraduate at KIET Group of Institutions.
                    </p>

                    <div className="grid grid-cols-2 gap-6 mt-8">
                        <div className="p-4 bg-black/40 border-l-2 border-orange-500 rounded-r-lg">
                            <h4 className="text-2xl font-bold text-white mb-1">02+</h4>
                            <p className="text-sm text-gray-400 uppercase tracking-wider">Years Coding</p>
                        </div>
                        <div className="p-4 bg-black/40 border-l-2 border-red-500 rounded-r-lg">
                            <h4 className="text-2xl font-bold text-white mb-1">10+</h4>
                            <p className="text-sm text-gray-400 uppercase tracking-wider">Projects Built</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
