import React from 'react';

const careers = [
    {
        title: 'Data Scientist',
        dailyTasks: 'Analyze datasets, build predictive models, present insights.',
        salary: '$90k – $130k',
        skills: 'Python, SQL, Machine Learning, Statistics',
    },
    {
        title: 'Cybersecurity Analyst',
        dailyTasks: 'Monitor security alerts, conduct vulnerability assessments, respond to incidents.',
        salary: '$80k – $120k',
        skills: 'Network Security, SIEM, Pen‑testing, Risk Analysis',
    },
    {
        title: 'UI/UX Designer',
        dailyTasks: 'Create wireframes, design prototypes, conduct user testing.',
        salary: '$70k – $110k',
        skills: 'Figma, Sketch, User Research, Visual Design',
    },
];

const CareerSimulation = () => {
    return (
        <section id="career-simulation" className="py-20 bg-gray-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-extrabold text-center text-primary mb-12">
                    Experience a Day in Your Future Career
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {careers.map((c, idx) => (
                        <div key={idx} className="bg-white border border-gray-100 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-8">
                            <h3 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-gray-100">
                                {c.title}
                            </h3>
                            <p className="text-gray-700 mb-3"><strong className="text-secondary">Daily tasks:</strong> {c.dailyTasks}</p>
                            <p className="text-gray-700 mb-3"><strong className="text-secondary">Salary range:</strong> <span className="text-accent font-semibold">{c.salary}</span></p>
                            <p className="text-gray-700"><strong className="text-secondary">Required skills:</strong> {c.skills}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CareerSimulation;
