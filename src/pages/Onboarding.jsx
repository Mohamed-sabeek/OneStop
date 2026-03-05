import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    GraduationCap,
    Heart,
    Code,
    Target,
    Upload,
    ChevronRight,
    ChevronLeft,
    Sparkles,
    CheckCircle2
} from 'lucide-react';
import { useUser } from '../context/UserContext';

function Onboarding() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();
    const { fetchProfile } = useUser();

    const [formData, setFormData] = useState({
        education: { currentLevel: '', fieldOfStudy: '', college: '' },
        interests: [],
        skills: [],
        careerGoals: { workStyle: '', industry: '', experienceLevel: '' },
        customSkill: '',
        resumeText: '' // Simplified for now
    });

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            // In a real app, you'd upload this to S3 or convert to text
            setFormData(prev => ({ ...prev, resumeText: `File: ${file.name}` }));
        }
    };

    const availableInterests = ['Programming', 'Data Analysis', 'Design', 'Business', 'Cybersecurity', 'AI / ML', 'Cloud Computing', 'Marketing'];
    const availableSkills = ['Python', 'JavaScript', 'React', 'SQL', 'Machine Learning', 'UI/UX', 'Networking', 'Data Visualization'];

    const handleInterestToggle = (interest) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }));
    };

    const handleSkillToggle = (skill) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.includes(skill)
                ? prev.skills.filter(s => s !== skill)
                : [...prev.skills, skill]
        }));
    };

    const handleAddCustomSkill = () => {
        if (formData.customSkill && !formData.skills.includes(formData.customSkill)) {
            setFormData(prev => ({
                ...prev,
                skills: [...prev.skills, formData.customSkill],
                customSkill: ''
            }));
        }
    };

    const handleNext = () => setStep(s => s + 1);
    const handlePrev = () => setStep(s => s - 1);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            // Store profile data
            await axios.post('http://localhost:5000/api/ai/analyze-profile', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            await fetchProfile(); // Refresh global user state
            navigate('/dashboard');
        } catch (err) {
            console.error('Error analyzing profile:', err);
            alert('Failed to analyze profile. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const steps = [
        { id: 1, name: 'Education', icon: GraduationCap },
        { id: 2, name: 'Interests', icon: Heart },
        { id: 3, name: 'Skills', icon: Code },
        { id: 4, name: 'Goals', icon: Target },
        { id: 5, name: 'Resume', icon: Upload },
    ];

    return (
        <div className="min-h-screen bg-[#0B1120] flex flex-col items-center justify-center p-6 sm:p-12 text-white">
            <div className="w-full max-w-3xl">
                {/* Header & Progress */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center p-3 bg-secondary/10 rounded-2xl mb-4">
                        <Sparkles className="text-accent" size={32} />
                    </div>
                    <h1 className="text-4xl font-bold font-poppins mb-2">Build Your AI Profile</h1>
                    <p className="text-gray-400">Let's personalize your career journey in 5 quick steps.</p>
                </div>

                {/* Step Indicators */}
                <div className="flex justify-between items-center mb-12 relative px-4">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 -translate-y-1/2 z-0"></div>
                    <div
                        className="absolute top-1/2 left-0 h-1 bg-secondary -translate-y-1/2 z-0 transition-all duration-500"
                        style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                    ></div>

                    {steps.map((s) => {
                        const Icon = s.icon;
                        const isCompleted = step > s.id;
                        const isActive = step === s.id;
                        return (
                            <div key={s.id} className="relative z-10 flex flex-col items-center">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${isCompleted ? 'bg-secondary text-white' : isActive ? 'bg-gradient-to-br from-secondary to-accent text-white scale-110 shadow-lg shadow-secondary/20' : 'bg-gray-800 text-gray-500 border-2 border-transparent'}`}>
                                    {isCompleted ? <CheckCircle2 size={24} /> : <Icon size={24} />}
                                </div>
                                <span className={`absolute -bottom-7 text-xs font-bold uppercase tracking-wider whitespace-nowrap ${isActive ? 'text-white' : 'text-gray-500'}`}>
                                    {s.name}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* Form Card */}
                <div className="bg-[#1E293B] p-8 sm:p-10 rounded-[2rem] shadow-2xl border border-gray-800 min-h-[450px] flex flex-col transition-all duration-500">
                    <div className="flex-1">
                        {step === 1 && (
                            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                                <h3 className="text-2xl font-bold font-poppins mb-6">Education Details</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Current Education Level</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            {["High School", "Bachelor's", "Master's", "PhD"].map(level => (
                                                <button
                                                    key={level}
                                                    onClick={() => setFormData({ ...formData, education: { ...formData.education, currentLevel: level } })}
                                                    className={`p-3 rounded-xl border-2 transition-all font-medium ${formData.education.currentLevel === level ? 'border-secondary bg-secondary/10 text-white' : 'border-gray-800 bg-gray-900/50 text-gray-400 hover:border-gray-700'}`}
                                                >
                                                    {level}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Field of Study</label>
                                            <input
                                                type="text"
                                                placeholder="e.g. Computer Science"
                                                className="w-full bg-gray-900/50 border-2 border-gray-800 rounded-xl px-4 py-3 focus:border-secondary outline-none transition-all"
                                                value={formData.education.fieldOfStudy}
                                                onChange={e => setFormData({ ...formData, education: { ...formData.education, fieldOfStudy: e.target.value } })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">University</label>
                                            <input
                                                type="text"
                                                placeholder="e.g. Stanford University"
                                                className="w-full bg-gray-900/50 border-2 border-gray-800 rounded-xl px-4 py-3 focus:border-secondary outline-none transition-all"
                                                value={formData.education.college}
                                                onChange={e => setFormData({ ...formData, education: { ...formData.education, college: e.target.value } })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                                <h3 className="text-2xl font-bold font-poppins mb-6">Your Interests</h3>
                                <p className="text-gray-400 mb-6">Select topics that excite you the most.</p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {availableInterests.map(interest => (
                                        <button
                                            key={interest}
                                            onClick={() => handleInterestToggle(interest)}
                                            className={`p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-2 group ${formData.interests.includes(interest) ? 'bg-secondary border-secondary text-white' : 'border-gray-800 bg-gray-900/50 text-gray-400 hover:border-gray-700'}`}
                                        >
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.interests.includes(interest) ? 'bg-white/20' : 'bg-gray-800 group-hover:bg-gray-700'}`}>
                                                <Heart size={20} className={formData.interests.includes(interest) ? 'fill-white' : ''} />
                                            </div>
                                            <span className="text-sm font-bold">{interest}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                                <h3 className="text-2xl font-bold font-poppins mb-6">Core Skills</h3>
                                <p className="text-gray-400 mb-6">What tools and technologies do you already know?</p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                                    {availableSkills.map(skill => (
                                        <button
                                            key={skill}
                                            onClick={() => handleSkillToggle(skill)}
                                            className={`p-3 rounded-xl border-2 transition-all font-bold text-sm ${formData.skills.includes(skill) ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'border-gray-800 bg-gray-900/50 text-gray-500 hover:border-gray-700'}`}
                                        >
                                            {skill}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex gap-3">
                                    <input
                                        type="text"
                                        placeholder="Add custom skill..."
                                        className="flex-1 bg-gray-900/50 border-2 border-gray-800 rounded-xl px-4 py-3 focus:border-secondary outline-none transition-all"
                                        value={formData.customSkill}
                                        onChange={e => setFormData({ ...formData, customSkill: e.target.value })}
                                        onKeyPress={e => e.key === 'Enter' && handleAddCustomSkill()}
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAddCustomSkill}
                                        className="bg-accent text-primary px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all"
                                    >
                                        Add
                                    </button>
                                </div>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {formData.skills.map(s => (
                                        <span key={s} className="bg-secondary/10 text-secondary border border-secondary/20 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
                                            {s} <button onClick={() => handleSkillToggle(s)} className="hover:text-white">&times;</button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                                <h3 className="text-2xl font-bold font-poppins mb-6">Career Goals</h3>
                                <div className="space-y-8">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Preferred Work Style</label>
                                        <div className="flex flex-wrap gap-3">
                                            {['Technical', 'Creative', 'Analytical', 'Management'].map(style => (
                                                <button
                                                    key={style}
                                                    onClick={() => setFormData({ ...formData, careerGoals: { ...formData.careerGoals, workStyle: style } })}
                                                    className={`px-6 py-3 rounded-xl border-2 font-bold transition-all ${formData.careerGoals.workStyle === style ? 'bg-accent text-primary border-accent' : 'border-gray-800 bg-gray-900/50 text-gray-400 hover:border-gray-700'}`}
                                                >
                                                    {style}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Industry Preference</label>
                                        <div className="flex flex-wrap gap-3">
                                            {['Tech', 'Finance', 'Healthcare', 'Startups'].map(ind => (
                                                <button
                                                    key={ind}
                                                    onClick={() => setFormData({ ...formData, careerGoals: { ...formData.careerGoals, industry: ind } })}
                                                    className={`px-6 py-3 rounded-xl border-2 font-bold transition-all ${formData.careerGoals.industry === ind ? 'bg-secondary text-white border-secondary' : 'border-gray-800 bg-gray-900/50 text-gray-400 hover:border-gray-700'}`}
                                                >
                                                    {ind}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 5 && (
                            <div className="animate-in fade-in slide-in-from-right-8 duration-500 flex flex-col items-center text-center">
                                <h3 className="text-2xl font-bold font-poppins mb-4">Resume Upload</h3>
                                <p className="text-gray-400 mb-8 max-w-sm">Upload your resume to help our AI better understand your career trajectory.</p>
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className={`w-full border-4 border-dashed rounded-[2rem] p-12 transition-all cursor-pointer group ${selectedFile ? 'border-secondary/50 bg-secondary/5' : 'border-gray-800 hover:border-secondary/50 hover:bg-secondary/5'}`}
                                >
                                    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-4 transition-transform ${selectedFile ? 'bg-secondary text-white' : 'bg-gray-800 group-hover:scale-110'}`}>
                                        <Upload className={selectedFile ? 'text-white' : 'text-gray-400 group-hover:text-secondary'} size={32} />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm font-bold text-white uppercase tracking-widest">
                                            {selectedFile ? selectedFile.name : 'Click to upload'}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB` : 'PDF up to 10MB'}
                                        </p>
                                    </div>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileChange}
                                        className="hidden"
                                        accept=".pdf"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="mt-12 flex justify-between items-center">
                        <button
                            type="button"
                            onClick={handlePrev}
                            disabled={step === 1}
                            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                        >
                            <ChevronLeft size={20} /> Back
                        </button>

                        {step < 5 ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="flex items-center gap-2 bg-gradient-to-r from-secondary to-accent text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-secondary/20"
                            >
                                Continue <ChevronRight size={20} />
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={loading}
                                className={`flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-primary/20 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {loading ? 'Launching AI...' : 'Generate My Career Path'} <Sparkles size={20} />
                            </button>
                        )}
                    </div>
                </div>

                <p className="text-center mt-8 text-xs text-gray-600 font-bold uppercase tracking-[0.2em]">Step {step} of 5</p>
            </div>
        </div>
    );
}

export default Onboarding;
