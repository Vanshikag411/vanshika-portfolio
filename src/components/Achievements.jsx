import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Zap } from 'lucide-react';

const Achievements = () => {
    const achievements = [
        {
            title: "1st Position – InnoTech 2025",
            category: "Robotics & Automation Track",
            icon: <Award size={32} className="text-orange-500" />,
            description: "Secured first place in the Departmental InnoTech competition by designing and implementing an innovative robotics solution, demonstrating strong problem-solving and technical skills.",
            date: "2025",
        },
        {
            title: "3rd Position – BITBOX 5.0 Hackathon",
            category: "Smart Helmet System",
            icon: <Zap size={32} className="text-yellow-500" />,
            description: "Secured third position as part of a team for developing a Smart Helmet System focused on accident detection and emergency alert mechanisms for two-wheelers, integrating IoT and safety technologies.",
            date: "2025",
        },
    ];

    return (
        <section id="achievements" className="py-20 bg-black relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-900/10 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center"
                >
                    <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Milestones</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2 text-white">
                        Achievements & Recognition
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {achievements.map((achievement, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="relative group p-8 rounded-2xl bg-neutral-900/50 backdrop-blur-sm border border-white/10 overflow-hidden hover:border-orange-500/50 transition-all duration-300"
                        >
                            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl"></div>

                            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                                <div className="p-4 bg-black/40 rounded-full border border-white/10 group-hover:border-orange-500/50 transition-colors shrink-0">
                                    {achievement.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">
                                        {achievement.title}
                                    </h3>
                                    <span className="text-sm font-semibold text-gray-400 uppercase tracking-wide block mb-3">
                                        {achievement.category} • <span className="text-orange-500">{achievement.date}</span>
                                    </span>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {achievement.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
