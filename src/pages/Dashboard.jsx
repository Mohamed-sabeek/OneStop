import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import JobMarketTrends from '../components/JobMarketTrends';
import {
    Target,
    BookOpen,
    Map,
    CheckCircle2,
    AlertCircle,
    TrendingUp,
    Briefcase,
    CheckCircle
} from 'lucide-react';

function Dashboard() {
    const { user } = useUser();
    const navigate = useNavigate();
    const report = user?.aiReport;

    const isSkillLearned = (skillName) => {
        return user?.userSkills?.some(s => s.name === skillName && s.learned);
    };

    return (
        <>
            {/* Top Header Section */}
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-white font-poppins mb-1">
                        Welcome back, {user.name.split(' ')[0]} 👋
                    </h1>
                    <p className="text-gray-400">
                        Here is your personalized AI career workspace.
                    </p>
                </div>
                <Link to="/profile" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-secondary to-accent p-1 shadow-lg group-hover:scale-110 transition-transform">
                        <div className="w-full h-full bg-[#1E293B] rounded-full flex items-center justify-center text-white font-bold text-lg">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </Link>
            </div>

            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-[#1E293B] p-6 rounded-xl shadow-lg flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-green-900/30 text-green-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Target size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 font-medium">Top Match Score</p>
                        <p className="text-2xl font-bold text-white font-poppins">{report?.career_matches?.[0]?.score || 0}%</p>
                    </div>
                </div>

                <div className="bg-[#1E293B] p-6 rounded-xl shadow-lg flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-blue-900/30 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <BookOpen size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 font-medium">Courses Suggested</p>
                        <p className="text-2xl font-bold text-white font-poppins">{report?.recommended_courses?.length || 0}</p>
                    </div>
                </div>

                <div className="bg-[#1E293B] p-6 rounded-xl shadow-lg flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-purple-900/30 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 font-medium">Roadmap Progress</p>
                        <p className="text-2xl font-bold text-white font-poppins">
                            {user?.roadmapProgress?.completedSteps?.length || 0} / {report?.learning_roadmap?.length || 0}
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Grid Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Career Matches */}
                <section className="bg-[#1E293B] p-6 rounded-xl shadow-lg">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-secondary/20 rounded-lg text-secondary">
                            <Briefcase size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white font-poppins">Top Career Matches</h2>
                    </div>
                    <div className="space-y-6">
                        {report?.career_matches?.map((match, idx) => (
                            <div key={idx} className="group cursor-default">
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-semibold text-gray-200">{match.career}</span>
                                    <span className="text-sm font-bold text-accent">{match.score}%</span>
                                </div>
                                <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                                    <div
                                        className="bg-gradient-to-r from-secondary to-accent h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                                        style={{ width: `${match.score}%` }}
                                    >
                                        <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite] -translate-x-full"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Skill Gaps */}
                <section className="bg-[#1E293B] p-6 rounded-xl shadow-lg flex flex-col">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-red-900/20 rounded-lg text-red-500">
                            <AlertCircle size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white font-poppins">Skills to Acquire</h2>
                    </div>
                    <div className="flex flex-wrap gap-2 flex-1 content-start">
                        {report?.skill_gap?.map((skill, idx) => {
                            const completed = isSkillLearned(skill);
                            return (
                                <button
                                    key={idx}
                                    onClick={() => navigate(`/skills-gap?skill=${encodeURIComponent(skill)}`)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all border-2 ${completed
                                        ? 'bg-green-500/10 border-green-500 text-green-400 hover:bg-green-500/20'
                                        : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-secondary hover:text-white hover:-translate-y-0.5'
                                        }`}
                                >
                                    {completed && <CheckCircle size={14} />}
                                    {skill}
                                    {completed && <span className="text-[10px] ml-1 uppercase opacity-70">Completed</span>}
                                </button>
                            );
                        })}
                        {(!report?.skill_gap || report.skill_gap.length === 0) && (
                            <p className="text-gray-300 text-sm italic">You have a strong skill foundation!</p>
                        )}
                    </div>
                </section>

                {/* Learning Roadmap (Timeline) */}
                <section className="bg-[#1E293B] p-6 rounded-xl shadow-lg lg:col-span-2">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-accent/20 rounded-lg text-accent">
                            <Map size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white font-poppins">Actionable Roadmap</h2>
                    </div>

                    <div className="relative border-l-2 border-gray-700 ml-4 pb-4 space-y-8">
                        {report?.learning_roadmap?.map((step, idx) => {
                            const isCompleted = user?.roadmapProgress?.completedSteps?.includes(idx);
                            return (
                                <div key={idx} className="relative pl-8 group">
                                    <div className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-4 transition-all duration-300 flex items-center justify-center ${isCompleted
                                        ? 'bg-accent border-accent text-[#1E293B]'
                                        : 'bg-gray-800 border-gray-600 group-hover:border-accent'
                                        }`}>
                                        {isCompleted && <CheckCircle2 size={10} strokeWidth={4} />}
                                    </div>
                                    <div className={`rounded-xl p-5 border shadow-sm transition-all group-hover:-translate-y-1 ${isCompleted
                                        ? 'bg-accent/5 border-accent/20'
                                        : 'bg-gray-700/30 border-gray-700'
                                        }`}>
                                        <div className="flex justify-between items-center mb-1">
                                            <h3 className={`font-bold font-poppins text-lg ${isCompleted ? 'text-accent' : 'text-white'}`}>
                                                Step {idx + 1}
                                            </h3>
                                            {isCompleted && (
                                                <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/10 px-2 py-1 rounded-md">
                                                    Completed
                                                </span>
                                            )}
                                        </div>
                                        <p className={`leading-relaxed ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-300'}`}>
                                            {step}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Recommended Courses */}
                <section className="bg-[#1E293B] p-6 rounded-xl shadow-lg lg:col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-blue-900/20 rounded-lg text-blue-500">
                            <BookOpen size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-white font-poppins">Recommended Resources</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {report?.recommended_courses?.map((course, idx) => (
                            <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-gray-700/30 border border-gray-700 hover:bg-gray-700 transition-colors group">
                                <div className="mt-0.5 text-accent">
                                    <CheckCircle2 size={18} />
                                </div>
                                <span className="text-gray-200 font-medium group-hover:text-accent transition-colors">
                                    {course}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Global Market Trends */}
                <div className="lg:col-span-2">
                    <div className="bg-[#1E293B] p-6 rounded-xl shadow-lg pb-2">
                        <JobMarketTrends />
                    </div>
                </div>

            </div>
        </>
    );
}

export default Dashboard;
