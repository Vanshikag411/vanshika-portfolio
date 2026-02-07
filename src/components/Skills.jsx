import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const cleanSkill = (skill) => {
    // Clean up strings, removing extra spaces or inconsistent formatting
    return skill.replace(/\s+/g, ' ').trim();
};

const SkillCard = ({ title, skills, color }) => {
    return (
        <motion.div
            className="relative group p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            {/* Animated Glow Effect */}
            <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${color} opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-500`}></div>
            <div className="relative z-10">
                <h3 className="text-xl font-bold bg-gradient-to-r from-gray-100 to-gray-400 bg-clip-text text-transparent mb-4">{title}</h3>
                <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 bg-black/40 border border-white/10 rounded-full text-sm font-medium text-gray-300 hover:border-orange-500/50 hover:text-white transition-colors cursor-default"
                        >
                            {cleanSkill(skill)}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages & Core",
            skills: ["Java", "Python", "C/C++", "Data Structures", "OOPs"],
            color: "from-blue-500 to-cyan-500"
        },
        {
            title: "Frontend Development",
            skills: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "Bootstrap"],
            color: "from-purple-500 to-pink-500"
        },
        {
            title: "Backend & APIs",
            skills: ["Node.js", "Express.js", "REST APIs", "Microservices Architecture"],
            color: "from-green-500 to-emerald-500"
        },
        {
            title: "Databases & Cloud",
            skills: ["MySQL", "MongoDB", "Mongoose", "Firebase"],
            color: "from-orange-500 to-yellow-500"
        },
        {
            title: "DevOps & Tools",
            skills: ["Git", "GitHub", "Vite", "Postman", "VS Code"],
            color: "from-red-500 to-rose-500"
        }
    ];

    return (
        <section id="skills" className="py-20 bg-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/20 to-transparent"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-4">
                        Technical Arsenal
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A robust set of technologies I use to build scalable, high-performance applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => (
                        <SkillCard
                            key={index}
                            title={category.title}
                            skills={category.skills}
                            color={category.color}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;

