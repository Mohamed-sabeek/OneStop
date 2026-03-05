import React from 'react';
import { IconContext } from 'react-icons';

const FeatureCard = ({ icon, title, description }) => {
    return (
        <div className="bg-white rounded-xl shadow-md cursor-default hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-6 flex flex-col items-center text-center border border-gray-100 group">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <IconContext.Provider value={{ size: '2em', className: 'text-secondary group-hover:text-accent transition-colors' }}>
                    {icon}
                </IconContext.Provider>
            </div>
            <h3 className="text-xl font-bold mb-3 text-primary">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
};

export default FeatureCard;
