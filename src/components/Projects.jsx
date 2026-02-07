import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const projects = [
    {
        title: "SAMADHAN",
        category: "Full Stack Web App",
        description: "A comprehensive issue resolution system designed to streamline grievance redressal. Features include user-friendly reporting, admin dashboards for tracking, and automated status updates.",
        tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
        github: "https://github.com/Vanshikag411/Samadhan-v0",
        live: "#"
    },
    {
        title: "Emovia",
        category: "Mental Wellness Platform",
        description: "An accessible mental therapy web application focused on user well-being. Includes mood tracking, resource libraries, and connection to professional support.",
        tech: ["React", "Tailwind CSS", "Framer Motion"],
        image: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop",
        github: "https://github.com/Vanshikag411/Emovia",
        live: "#"
    },
    {
        title: "RideShield",
        category: "IoT & Safety System",
        description: "Smart helmet prototype with accident detection and emergency alert logic. Integrates hardware sensors with a web interface for real-time monitoring.",
        tech: ["IoT", "ESP32", "Embedded C++", "Web Sockets"],
        image: "/images/helmet.jpg",
        github: "#",
        live: "#"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-black text-white relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="text-orange-500 font-medium tracking-wider uppercase text-sm">Selected Work</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
                        Featured Projects
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            whileHover={{ y: -10 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative bg-zinc-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-orange-500/50 transition-all duration-500"
                        >
                            {/* Image Container with Overlay */}
                            <div className="relative h-64 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                                <motion.img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Tech Badges */}
                                <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                                    {project.tech.slice(0, 3).map((t, i) => (
                                        <span key={i} className="text-xs font-semibold px-2 py-1 bg-black/60 backdrop-blur-md rounded text-white border border-white/10">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 relative z-20 bg-background">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <span className="text-orange-500 text-xs font-bold uppercase tracking-wider">{project.category}</span>
                                        <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-orange-400 transition-colors">
                                            {project.title}
                                        </h3>
                                    </div>
                                    <div className="flex gap-3">
                                        <a href={project.github} className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                                            <Github size={20} />
                                        </a>
                                        <a href={project.live} className="text-gray-400 hover:text-orange-500 transition-colors" target="_blank" rel="noopener noreferrer">
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>

                                <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                                    {project.description}
                                </p>


                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
