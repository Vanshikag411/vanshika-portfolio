import React from 'react';
import { motion } from 'framer-motion';
import { Award, Database, Code } from 'lucide-react';

const Certifications = () => {
    const certifications = [
        {
            title: "Udemy Java Course",
            issuer: "Abdul Bari",
            icon: <Code size={32} className="text-orange-500" />,
            description: "Comprehensive training in Java fundamentals, OOP concepts, and practical implementations.",
            date: "2024",
            link: "#"
        },
        {
            title: "Database Programming with SQL",
            issuer: "Oracle",
            icon: <Database size={32} className="text-orange-500" />,
            description: "Gained practical knowledge of SQL queries, data manipulation, joins, subqueries, and constraints.",
            date: "2024",
            link: "#"
        },
        {
            title: "SQL (Basic)",
            issuer: "HackerRank",
            icon: <Award size={32} className="text-orange-500" />,
            description: "Validated ability to write efficient SQL queries using joins, aggregates, and subqueries.",
            date: "2023",
            link: "#"
        }
    ];

    return (
        <section id="certifications" className="py-20 bg-neutral-900 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center"
                >
                    <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Credentials</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2 text-white">
                        Certifications
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 rounded-2xl bg-black/40 border border-white/10 hover:border-orange-500/50 hover:bg-black/60 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-600/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500"></div>

                            <div className="mb-6 relative z-10 p-3 bg-neutral-800 w-fit rounded-lg border border-white/5 group-hover:border-orange-500/30 transition-colors">
                                {cert.icon}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                                {cert.title}
                            </h3>
                            <p className="text-sm text-orange-500 font-medium mb-4 uppercase tracking-wider">
                                {cert.issuer}
                            </p>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                {cert.description}
                            </p>

                            <div className="flex justify-between items-center mt-auto border-t border-white/5 pt-4">
                                <span className="text-xs text-gray-500 font-mono">{cert.date}</span>
                                <a href={cert.link} className="text-sm font-semibold text-white hover:text-orange-500 transition-colors flex items-center gap-1">
                                    View Credential &rarr;
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
