import React from 'react';
import { useUser } from '../context/UserContext';
import { Star, Trophy, Target, BookOpen, Map } from 'lucide-react';

const CareerReportPDF = () => {
    const { user } = useUser();

    if (!user || !user.aiReport) return null;

    const { aiReport, onboardingData } = user;

    return (
        <div id="pdf-container" className="hidden">
            <div
                id="pdf-content"
                className="bg-white text-gray-900 p-[40px] w-[210mm] min-h-[297mm] font-sans"
                style={{ fontSize: '12px', lineHeight: '1.5' }}
            >
                {/* Header */}
                <div className="border-b-2 border-primary pb-6 mb-8 flex justify-between items-baseline">
                    <div>
                        <h1 className="text-3xl font-bold text-primary">Career Strategy Report</h1>
                        <p className="text-gray-500 font-bold uppercase tracking-widest mt-1">Personalized Analysis & Roadmap</p>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-lg">{user.name}</p>
                        <p className="text-gray-500">{new Date().toLocaleDateString()}</p>
                    </div>
                </div>

                {/* Profile Summary */}
                <div className="mb-8 bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                        <Target size={18} /> Profile Overview
                    </h2>
                    <table className="w-full text-left">
                        <tbody>
                            <tr>
                                <th className="py-2 text-gray-500 w-1/4">Education</th>
                                <td className="py-2 font-semibold">{onboardingData?.education?.currentLevel} in {onboardingData?.education?.fieldOfStudy}</td>
                            </tr>
                            <tr>
                                <th className="py-2 text-gray-500">Career Goal</th>
                                <td className="py-2 font-semibold">{onboardingData?.careerGoals?.industry} ({onboardingData?.careerGoals?.workStyle})</td>
                            </tr>
                            <tr>
                                <th className="py-2 text-gray-500">Known Skills</th>
                                <td className="py-2 font-semibold">{onboardingData?.skills?.join(', ')}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Career Matches */}
                <div className="mb-8">
                    <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                        <Trophy size={18} /> Top Career Recommendations
                    </h2>
                    <table className="w-full border-collapse rounded-xl overflow-hidden shadow-sm">
                        <thead>
                            <tr className="bg-primary text-white">
                                <th className="p-4 text-left">Role</th>
                                <th className="p-4 text-center">Match Score</th>
                                <th className="p-4 text-left">Key Required Skills</th>
                            </tr>
                        </thead>
                        <tbody>
                            {aiReport.career_matches.map((match, idx) => (
                                <tr key={idx} className="border-b border-gray-100 even:bg-gray-50/50">
                                    <td className="p-4 font-bold text-primary">{match.career}</td>
                                    <td className="p-4 text-center">
                                        <span className="bg-accent/10 text-accent font-bold px-3 py-1 rounded-lg">
                                            {match.score}%
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-600 text-xs italic">
                                        Relevant to your {onboardingData?.skills?.[0] || 'background'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Skills Gap */}
                <div className="mb-8" style={{ pageBreakInside: 'avoid' }}>
                    <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                        <Star size={18} /> Targeted Skills to Acquire
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {aiReport.skill_gap.map((skill, idx) => (
                            <span key={idx} className="bg-gray-100 border border-gray-200 text-primary px-4 py-2 rounded-lg font-bold text-xs uppercase">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Roadmap Summary */}
                <div className="mb-8" style={{ pageBreakInside: 'avoid' }}>
                    <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                        <Map size={18} /> Strategic Action Plan
                    </h2>
                    <div className="space-y-4">
                        {aiReport.learning_roadmap.map((step, idx) => (
                            <div key={idx} className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                                <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-bold shrink-0">
                                    {idx + 1}
                                </div>
                                <p className="text-gray-700 leading-relaxed font-medium">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Courses */}
                <div style={{ pageBreakInside: 'avoid' }}>
                    <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                        <BookOpen size={18} /> Recommended Resources
                    </h2>
                    <ul className="grid grid-cols-2 gap-4">
                        {aiReport.recommended_courses.map((course, idx) => (
                            <li key={idx} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
                                <div className="w-2 h-2 rounded-full bg-secondary"></div>
                                <span className="font-medium text-gray-600">{course}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Footer */}
                <div className="mt-12 pt-6 border-t border-gray-200 text-center">
                    <p className="text-gray-400 font-bold uppercase tracking-widest" style={{ fontSize: '10px' }}>
                        Powered by OneStop AI Career Advisor
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CareerReportPDF;
