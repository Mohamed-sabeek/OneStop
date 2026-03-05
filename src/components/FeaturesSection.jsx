import React from 'react';
import FeatureCard from './FeatureCard';
import { FaBrain, FaFileAlt, FaChartLine, FaRoad, FaChartBar, FaRobot, FaBook, FaBriefcase } from 'react-icons/fa';

const features = [
    {
        icon: <FaBrain />,
        title: 'AI Career Recommendation',
        description: 'Get personalized career suggestions powered by AI.'
    },
    {
        icon: <FaFileAlt />,
        title: 'Resume Skill Analyzer',
        description: 'Analyze your resume to highlight key skills.'
    },
    {
        icon: <FaChartLine />,
        title: 'Skill Gap Analysis',
        description: 'Identify gaps between your current skills and target roles.'
    },
    {
        icon: <FaRoad />,
        title: 'Personalized Career Roadmap',
        description: 'A step‑by‑step plan to reach your dream career.'
    },
    {
        icon: <FaChartBar />,
        title: 'Job Market Intelligence Dashboard',
        description: 'Live insights on demand for your chosen fields.'
    },
    {
        icon: <FaRobot />,
        title: 'AI Career Chatbot',
        description: 'Chat with an AI assistant for career advice.'
    },
    {
        icon: <FaBook />,
        title: 'Course Recommendations',
        description: 'Curated learning paths to close skill gaps.'
    },
    {
        icon: <FaBriefcase />,
        title: 'Internship & Opportunity Finder',
        description: 'Discover internships and entry‑level jobs.'
    }
];

const FeaturesSection = () => {
    return (
        <section id="features" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-center text-primary mb-12">
                    Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <FeatureCard
                            key={idx}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
