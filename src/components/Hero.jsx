import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section id="home" className="bg-gradient-to-r from-[#490B3D] via-[#BD1E51] to-[#490B3D] bg-[length:200%_auto] text-white py-24 shadow-inner">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-md">
                    Find Your Perfect Career Path with <span className="text-accent underline decoration-secondary">AI</span>
                </h1>
                <p className="text-lg md:text-xl mb-10 text-gray-200 drop-shadow-sm font-medium">
                    An intelligent platform that analyzes your skills, interests, and goals to recommend the best career, learning roadmap, and <span className="text-accent font-bold">opportunities</span>.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link to="/register" className="bg-secondary text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-accent hover:-translate-y-1 hover:shadow-xl hover:text-primary transition-all duration-300 text-lg">
                        Get Started
                    </Link>
                    <a href="#career-simulation" className="bg-white text-primary font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 text-lg border-2 border-transparent">
                        Explore Careers
                    </a>
                </div>
            </div>

            <style jsx>{`
                @keyframes gradient-x {
                    0%, 100% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                }
                section {
                    animation: gradient-x 15s ease infinite;
                }
            `}</style>
        </section>
    );
};

export default Hero;
