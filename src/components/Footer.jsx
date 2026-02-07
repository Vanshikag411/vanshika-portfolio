import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black py-8 border-t border-white/10">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                <p>&copy; {new Date().getFullYear()} Vanshika Gupta. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="https://github.com/Vanshikag411" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                    <a href="https://www.linkedin.com/in/vanshika-gupta-a92645296/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                    <a href="mailto:vanshikag411@gmail.com" className="hover:text-white transition-colors">Email</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
