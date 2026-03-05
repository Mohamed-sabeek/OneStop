import React from 'react';
import { Link } from 'react-router-dom';

const CallToAction = () => {
    return (
        <section className="bg-primary text-white py-20 text-center shadow-inner">
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
                    Ready to Accelerate Your Career?
                </h2>
                <p className="text-lg md:text-xl text-gray-300 mb-10">
                    Join thousands of professionals finding their path with our AI-driven insights. It's fast, personalized, and free to try.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link to="/register" className="bg-secondary text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-accent hover:-translate-y-1 hover:shadow-xl hover:text-primary transition-all duration-300 text-lg">
                        Get Started Now
                    </Link>
                    <a href="#demo" className="bg-transparent border-2 border-accent text-accent font-semibold py-3 px-8 rounded-full shadow-md hover:bg-accent hover:text-primary hover:-translate-y-1 hover:shadow-lg transition-all duration-300 text-lg">
                        Upload Resume
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
