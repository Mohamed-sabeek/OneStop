import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-primary text-gray-300 py-8 border-t border-gray-100/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <p className="text-sm">© 2026 OneStop – AI Career & Education Advisor</p>
                </div>
                <ul className="flex space-x-6">
                    <li><a href="#about" className="hover:text-accent transition-colors duration-200">About</a></li>
                    <li><a href="#careers" className="hover:text-accent transition-colors duration-200">Careers</a></li>
                    <li><a href="#contact" className="hover:text-accent transition-colors duration-200">Contact</a></li>
                    <li><a href="#privacy" className="hover:text-accent transition-colors duration-200">Privacy Policy</a></li>
                </ul>
            </div>
        </footer>
    );
};

export default Footer;
