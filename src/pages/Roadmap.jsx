import React from 'react';
import { useUser } from '../context/UserContext';
import { Map, CheckCircle2, Circle, Trophy, ArrowRight, Star } from 'lucide-react';

function Roadmap() {
    const { user, completeRoadmapStep } = useUser();
    const report = user?.aiReport;

    const completedSteps = user?.roadmapProgress?.completedSteps || [];

    const handleCompleteStep = async (idx) => {
        if (!completedSteps.includes(idx)) {
            await completeRoadmapStep(idx);
        }
    };

    const roadmapSteps = report?.learning_roadmap || [];
    const progress = roadmapSteps.length > 0
        ? Math.round((completedSteps.length / roadmapSteps.length) * 100)
        : 0;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white font-poppins mb-1 flex items-center gap-2">
                        <Map className="text-accent" /> Your Learning Journey
                    </h1>
                    <p className="text-gray-400">
                        Follow this step-by-step roadmap to reach your career goal.
                    </p>
                </div>

                <div className="w-full md:w-64 bg-[#1E293B] p-4 rounded-xl shadow-lg border border-transparent">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold text-gray-300">Overall Progress</span>
                        <span className="text-sm font-bold text-accent">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 h-2.5 rounded-full overflow-hidden">
                        <div
                            className="bg-accent h-full transition-all duration-1000 ease-out"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-700/50"></div>

                <div className="space-y-12">
                    {roadmapSteps.map((step, idx) => {
                        const isCompleted = completedSteps.includes(idx);
                        return (
                            <div key={idx} className="relative pl-20 group">
                                {/* Step Indicator */}
                                <div
                                    onClick={() => handleCompleteStep(idx)}
                                    className={`absolute left-4 top-0 w-8 h-8 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all duration-300 z-10 ${isCompleted
                                        ? 'bg-accent border-accent text-primary'
                                        : 'bg-[#1E293B] border-transparent text-gray-400 group-hover:border-accent shadow-sm'
                                        }`}
                                >
                                    {isCompleted ? <CheckCircle2 size={16} strokeWidth={3} /> : <Circle size={16} />}
                                </div>

                                <div className={`bg-[#1E293B] rounded-xl p-6 border shadow-lg transition-all duration-300 ${isCompleted
                                    ? 'border-accent/30 bg-accent/5'
                                    : 'border-transparent'
                                    }`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className={`text-xs font-bold uppercase tracking-widest mb-1 block ${isCompleted ? 'text-accent' : 'text-gray-400'}`}>
                                                Step {idx + 1}
                                            </span>
                                            <h3 className={`text-xl font-bold font-poppins ${isCompleted ? 'text-white line-through opacity-70' : 'text-white'}`}>
                                                {step.split('–')[0].trim()}
                                            </h3>
                                        </div>
                                        {isCompleted && (
                                            <div className="bg-accent/20 text-accent p-2 rounded-lg">
                                                <Trophy size={18} />
                                            </div>
                                        )}
                                    </div>

                                    <p className="text-gray-400 leading-relaxed mb-6">
                                        {step.split('–')[1]?.trim() || step}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1 text-xs font-semibold text-gray-400">
                                                <Star size={12} className="text-accent fill-accent" /> 250 XP
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleCompleteStep(idx)}
                                            disabled={isCompleted}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${isCompleted
                                                ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                                                : 'bg-primary text-white hover:bg-secondary'
                                                }`}
                                        >
                                            {isCompleted ? 'Completed' : 'Mark Completed'}
                                            {!isCompleted && <ArrowRight size={14} />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {progress === 100 && (
                <div className="bg-gradient-to-r from-secondary to-accent p-8 rounded-3xl text-white text-center shadow-xl animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <Trophy size={48} className="mx-auto mb-4" />
                    <h2 className="text-3xl font-bold font-poppins mb-2">Roadmap Complete!</h2>
                    <p className="opacity-90 max-w-md mx-auto">
                        Amazing work! You've completed all the steps in your career roadmap. You're now ready to take the next big step in your career journey.
                    </p>
                    <button className="mt-6 bg-white text-primary px-8 py-3 rounded-2xl font-bold hover:scale-105 transition-transform">
                        Explore Advanced Paths
                    </button>
                </div>
            )}
        </div>
    );
}

export default Roadmap;
