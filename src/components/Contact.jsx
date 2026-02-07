import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-black relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/20 to-transparent"></div>
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-orange-600/10 rounded-full blur-[128px] pointer-events-none"></div>

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 relative z-10 items-center">

                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Get in Touch</span>
                    <h2 className="text-5xl md:text-6xl font-black mt-4 mb-6 bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent">
                        Let's work together.
                    </h2>
                    <p className="text-gray-400 text-lg mb-10 w-full max-w-md leading-relaxed">
                        I'm currently available for freelance projects and open to full-time opportunities. If you have a project that needs some creative direction, I'd love to hear from you.
                    </p>

                    <div className="space-y-6">
                        <a href="mailto:vanshikag411@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                            <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center border border-white/10 group-hover:border-orange-500/50 transition-colors">
                                <Mail size={20} className="text-orange-500" />
                            </div>
                            <span className="text-lg">vanshikag411@gmail.com</span>
                        </a>
                        <a href="tel:+919140976867" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
                            <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center border border-white/10 group-hover:border-orange-500/50 transition-colors">
                                <Phone size={20} className="text-orange-500" />
                            </div>
                            <span className="text-lg">+91-9140976867</span>
                        </a>
                        <div className="flex gap-4 mt-8">
                            <a href="https://github.com/Vanshikag411" target="_blank" rel="noopener noreferrer" className="p-3 bg-neutral-900 rounded-full border border-white/10 hover:border-orange-500/50 hover:bg-neutral-800 transition-all text-white">
                                <Github size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/vanshika-gupta-a92645296/" target="_blank" rel="noopener noreferrer" className="p-3 bg-neutral-900 rounded-full border border-white/10 hover:border-orange-500/50 hover:bg-neutral-800 transition-all text-white">
                                <Linkedin size={24} />
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-neutral-900/50 border border-white/5 p-8 md:p-10 rounded-3xl backdrop-blur-sm relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-3xl pointer-events-none"></div>

                    <form action="https://formsubmit.co/vanshikag411@gmail.com" method="POST" className="space-y-6 relative z-10">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-gray-600"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-gray-600"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400">Message</label>
                            <textarea
                                name="message"
                                rows="4"
                                required
                                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-gray-600 resize-none"
                                placeholder="Tell me about your project..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-4 rounded-lg shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transform hover:-translate-y-1 transition-all duration-300"
                        >
                            Send Message
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
