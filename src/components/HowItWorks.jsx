import React from 'react';
import { FaUser, FaFileUpload, FaBrain, FaRoad } from 'react-icons/fa';

const steps = [
    {
        icon: <FaUser className="text-accent" size={40} />,
        title: 'Create Profile',
        description: 'Sign up and fill out your basic information.'
    },
    {
        icon: <FaFileUpload className="text-accent" size={40} />,
        title: 'Upload Resume / Answer Questions',
        description: 'Provide your resume or answer a short questionnaire.'
    },
    {
        icon: <FaBrain className="text-accent" size={40} />,
        title: 'AI Analyzes Skills and Interests',
        description: 'Our AI evaluates your data to find the best matches.'
    },
    {
        icon: <FaRoad className="text-accent" size={40} />,
        title: 'Get Career Recommendations and Learning Roadmap',
        description: 'Receive a personalized plan and next steps.'
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-center text-primary mb-12">
                    How It Works
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {steps.map((step, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center p-8 bg-white border border-gray-100 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                            {step.icon}
                            <h3 className="mt-6 text-xl font-semibold text-primary">{step.title}</h3>
                            <p className="mt-3 text-gray-600">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
