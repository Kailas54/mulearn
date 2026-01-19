import React from 'react';
import { Github, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary/80 backdrop-blur-md border-t border-white/10 py-8 mt-auto">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="text-2xl font-bold text-white">
                            Mulearn <span className="text-highlight">RIET</span>
                        </span>
                        <p className="text-gray-400 text-sm mt-2">
                            Empowering students through technology and innovation.
                        </p>
                    </div>
                    <div className="flex space-x-6">
                        <a href="https://www.instagram.com/mulearn_rie?igsh=MWJxdHp0d2I5dTRqcw==" className="text-gray-400 hover:text-highlight transition-colors" target="_blank" rel="noopener noreferrer">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="https://www.linkedin.com/company/mulearn-rie/" className="text-gray-400 hover:text-highlight transition-colors" target="_blank" rel="noopener noreferrer">
                            <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-highlight transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-gray-400 hover:text-highlight transition-colors">
                            <Twitter className="w-5 h-5" />
                        </a>
                    </div>
                </div>
                <div className="border-t border-white/10 mt-8 pt-8 text-center md:text-left">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} Mulearn RIET. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
