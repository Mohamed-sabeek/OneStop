import React from 'react';
import { useUser } from '../context/UserContext';
import { Target, AlertCircle, CheckCircle, ExternalLink, BookOpen, Brain } from 'lucide-react';

function SkillsGap() {
    const { user, updateSkill } = useUser();
    const report = user?.aiReport;

    // Skill status is now stored in user.userSkills array on backend
    const isSkillLearned = (skillName) => {
        return user?.userSkills?.some(s => s.name === skillName && s.learned);
    };

    const toggleLearned = async (skill) => {
        const currentlyLearned = isSkillLearned(skill);
        await updateSkill(skill, !currentlyLearned);
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white font-poppins mb-1 flex items-center gap-2">
                    <Target className="text-secondary" /> Skill Gap Analysis
                </h1>
                <p className="text-gray-400">
                    Specifically identified skills you need to achieve your career goals.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {report?.skill_gap?.map((skill, idx) => {
                    const isLearned = isSkillLearned(skill);
                    return (
                        <div
                            key={idx}
                            className={`bg-[#1E293B] p-6 rounded-xl shadow-lg border transition-all duration-300 ${isLearned
                                ? 'border-green-900/50 bg-green-900/10'
                                : 'border-transparent'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${isLearned ? 'bg-green-900/30 text-green-400' : 'bg-secondary/20 text-secondary'}`}>
                                        <Brain size={20} />
                                    </div>
                                    <h2 className={`text-xl font-bold font-poppins ${isLearned ? 'text-green-400' : 'text-white'}`}>
                                        {skill}
                                    </h2>
                                </div>
                                {isLearned && <CheckCircle size={24} className="text-green-500 animate-in fade-in zoom-in duration-300" />}
                            </div>

                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="flex-1 bg-gray-700/50 px-3 py-2 rounded-xl">
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Importance</p>
                                        <div className="flex gap-1">
                                            {[1, 2, 3].map(v => (
                                                <div key={v} className={`h-1.5 flex-1 rounded-full ${v <= 3 ? 'bg-secondary' : 'bg-gray-600'}`}></div>
                                            ))}
                                        </div>
                                        <p className="text-xs font-semibold text-gray-300 mt-1">High</p>
                                    </div>
                                    <div className="flex-1 bg-gray-700/50 px-3 py-2 rounded-xl">
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Difficulty</p>
                                        <div className="flex gap-1">
                                            {[1, 2, 3].map(v => (
                                                <div key={v} className={`h-1.5 flex-1 rounded-full ${v <= 2 ? 'bg-accent' : 'bg-gray-600'}`}></div>
                                            ))}
                                        </div>
                                        <p className="text-xs font-semibold text-gray-300 mt-1">Intermediate</p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                                        <BookOpen size={14} className="text-secondary" /> Recommended Resources
                                    </p>
                                    <ul className="space-y-2">
                                        <li className="flex items-center justify-between text-sm text-gray-400 group cursor-pointer hover:text-accent transition-colors">
                                            <span className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                                                Stanford {skill} Course
                                            </span>
                                            <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </li>
                                        <li className="flex items-center justify-between text-sm text-gray-400 group cursor-pointer hover:text-accent transition-colors">
                                            <span className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
                                                Advanced {skill} Guide
                                            </span>
                                            <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </li>
                                    </ul>
                                </div>

                                <button
                                    onClick={() => toggleLearned(skill)}
                                    className={`w-full py-2.5 rounded-xl font-bold transition-all duration-300 border-2 ${isLearned
                                        ? 'border-green-900/50 bg-[#1E293B] text-green-400 hover:bg-green-900/20'
                                        : 'border-secondary bg-secondary text-white shadow-lg shadow-secondary/20 hover:bg-accent hover:border-accent hover:text-primary'
                                        }`}
                                >
                                    {isLearned ? 'Mark as Unlearned' : 'Mark as Learned'}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default SkillsGap;
