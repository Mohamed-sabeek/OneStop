import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { BookOpen, Map, GraduationCap, Clock, Signal, ExternalLink, Sparkles } from 'lucide-react';

function Courses() {
    const { user } = useUser();
    const report = user?.aiReport;
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = [
        "All",
        "AI & Machine Learning",
        "Data Science",
        "UI/UX Design",
        "Software Development"
    ];

    // Mock data for specific categories since report data is just a list of strings
    const allCourses = report?.recommended_courses?.map((courseName, idx) => ({
        id: idx,
        title: courseName,
        provider: courseName.toLowerCase().includes('google') ? 'Google' : (courseName.toLowerCase().includes('stanford') ? 'Stanford' : 'Coursera'),
        duration: '10-12 weeks',
        level: 'Intermediate',
        category: idx % 2 === 0 ? "AI & Machine Learning" : "Data Science",
        url: "#"
    })) || [];

    const filteredCourses = selectedCategory === "All"
        ? allCourses
        : allCourses.filter(course => course.category === selectedCategory);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white font-poppins mb-1 flex items-center gap-2">
                        <BookOpen className="text-blue-500" /> Recommended Courses
                    </h1>
                    <p className="text-gray-400">
                        Tailored learning paths to bridge your specific skill gaps.
                    </p>
                </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 whitespace-nowrap shadow-md border ${selectedCategory === cat
                            ? 'bg-primary text-white border-primary'
                            : 'bg-[#1E293B] text-gray-300 border-transparent hover:border-primary/30'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                    <div key={course.id} className="bg-[#1E293B] rounded-xl shadow-lg flex flex-col group overflow-hidden">
                        <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-blue-900/20 text-blue-400 rounded-lg">
                                    <GraduationCap size={20} />
                                </div>
                                <span className="bg-blue-900/30 text-blue-400 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                                    {course.provider}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-white font-poppins mb-3 group-hover:text-accent transition-colors">
                                {course.title}
                            </h3>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="flex items-center gap-2 text-gray-400 text-sm">
                                    <Clock size={14} className="text-gray-400" />
                                    <span>{course.duration}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-400 text-sm">
                                    <Signal size={14} className="text-gray-400" />
                                    <span>{course.level}</span>
                                </div>
                            </div>

                            <div className="mt-auto pt-4 border-t border-gray-700/50 flex items-center justify-between">
                                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{course.category}</span>
                                <button className="flex items-center gap-2 text-accent font-bold text-sm hover:translate-x-1 transition-transform">
                                    Start Learning <ExternalLink size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredCourses.length === 0 && (
                    <div className="col-span-full py-12 text-center">
                        <div className="w-16 h-16 bg-[#1E293B] rounded-full flex items-center justify-center mx-auto mb-4">
                            <Sparkles className="text-gray-300" />
                        </div>
                        <p className="text-gray-400">No courses found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Courses;
