import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { User, Mail, GraduationCap, Code, Sparkles, LogOut, Edit, ShieldCheck, Heart, Trophy, Check, X, Camera, Lock } from 'lucide-react';

function Profile() {
    const { user, logout, updateProfile } = useUser();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        name: user?.name || '',
        education: user?.onboardingData?.education?.fieldOfStudy || '',
        careerGoal: user?.onboardingData?.careerGoals?.industry || ''
    });
    const profilePicInputRef = useRef(null);

    if (!user) return null;

    const currentXP = user.xp || 0;
    const level = user.level || 1;
    const xpForNextLevel = 500;
    const levelProgress = Math.round(((currentXP % xpForNextLevel) / xpForNextLevel) * 100);

    const handleProfilePicChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateProfile({ profilePic: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        await updateProfile(editForm);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditForm({
            name: user.name,
            education: user.onboardingData?.education?.fieldOfStudy || '',
            careerGoal: user.onboardingData?.careerGoals?.industry || ''
        });
        setIsEditing(false);
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white font-poppins mb-1 flex items-center gap-2">
                        <User className="text-primary" /> Profile Settings
                    </h1>
                    <p className="text-gray-400">
                        Manage your account information and career preferences.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => navigate('/onboarding')}
                        className="flex items-center gap-2 bg-[#1E293B] text-gray-200 border border-transparent px-5 py-2.5 rounded-xl hover:bg-gray-700 transition-all duration-300 font-bold shadow-md"
                    >
                        <Sparkles size={18} className="text-accent" />
                        Regenerate AI Report
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-[#1E293B] rounded-xl p-8 shadow-lg text-center transition-all duration-300">
                        <div className="relative inline-block mb-6">
                            <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-secondary to-accent p-1.5 shadow-xl">
                                <div className="w-full h-full bg-gray-900 rounded-[22px] flex items-center justify-center text-white font-bold text-4xl font-poppins overflow-hidden relative group">
                                    {user.profilePic ? (
                                        <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        user.name.charAt(0).toUpperCase()
                                    )}
                                    <div
                                        onClick={() => profilePicInputRef.current.click()}
                                        className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer"
                                    >
                                        <Camera size={24} className="text-white mb-1" />
                                        <span className="text-[10px] text-white font-bold uppercase tracking-widest">Update</span>
                                    </div>
                                    <input
                                        type="file"
                                        ref={profilePicInputRef}
                                        onChange={handleProfilePicChange}
                                        className="hidden"
                                        accept="image/*"
                                    />
                                </div>
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold text-white font-poppins">{user.name}</h2>

                        {/* Level & XP System */}
                        <div className="mt-6 mb-8 bg-gray-900/50 p-6 rounded-2xl border border-gray-800 shadow-inner">
                            <div className="flex justify-between items-end mb-4">
                                <div className="text-left">
                                    <span className="flex items-center gap-2 text-accent font-black text-xs uppercase tracking-[0.2em] mb-1">
                                        <Trophy size={14} /> Level {level}
                                    </span>
                                    <p className="text-white text-lg font-black font-poppins">{currentXP} <span className="text-gray-500 text-xs uppercase tracking-widest font-bold">Total XP</span></p>
                                </div>
                                <div className="text-right">
                                    <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Next Level</span>
                                    <p className="text-white text-sm font-bold">{currentXP % xpForNextLevel} / {xpForNextLevel} XP</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden p-1 border border-gray-700 shadow-inner">
                                <div
                                    className="h-full bg-gradient-to-r from-secondary via-accent to-secondary rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(189,30,81,0.3)]"
                                    style={{ width: `${levelProgress}%`, backgroundSize: '200% 100%' }}
                                ></div>
                            </div>
                            <div className="flex justify-between mt-2">
                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">{levelProgress}% Complete</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">{xpForNextLevel - (currentXP % xpForNextLevel)} XP to Level {level + 1}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Cards */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-[#1E293B] rounded-xl p-8 shadow-lg transition-all duration-300">
                        <div className="flex items-center justify-between mb-8 border-b border-gray-700/50 pb-4">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="text-green-500" />
                                <h3 className="text-xl font-bold text-white font-poppins">Account Details</h3>
                            </div>
                            {!isEditing ? (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="p-2 bg-gray-800 hover:bg-gray-700 text-accent rounded-xl transition-all shadow-md group"
                                >
                                    <Edit size={18} className="group-hover:scale-110 transition-transform" />
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleSave}
                                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-500 transition-all shadow-lg shadow-green-900/20"
                                    >
                                        <Check size={16} /> Save
                                    </button>
                                    <button
                                        onClick={handleCancel}
                                        className="flex items-center gap-2 bg-gray-800 text-gray-400 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-700 hover:text-white transition-all"
                                    >
                                        <X size={16} /> Cancel
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">
                                    <User size={12} /> Full Name
                                </div>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent transition-colors"
                                        value={editForm.name}
                                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    />
                                ) : (
                                    <p className="text-white font-semibold text-lg">{user.name}</p>
                                )}
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">
                                    <Mail size={12} /> Email Address
                                </div>
                                <div className="relative group">
                                    <p className="text-gray-500 font-semibold text-lg bg-gray-900/30 px-3 py-2 rounded-lg border border-gray-800/50 cursor-not-allowed italic flex items-center justify-between">
                                        <span>{user.email}</span>
                                        <Lock size={14} className="text-gray-600" title="Secure & Verified" />
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">
                                    <GraduationCap size={12} /> Education
                                </div>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent transition-colors"
                                        value={editForm.education}
                                        onChange={(e) => setEditForm({ ...editForm, education: e.target.value })}
                                    />
                                ) : (
                                    <p className="text-white font-semibold text-lg">{user.onboardingData?.education?.fieldOfStudy || 'Not specified'}</p>
                                )}
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">
                                    <Heart size={12} /> Career Goal
                                </div>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent transition-colors"
                                        value={editForm.careerGoal}
                                        onChange={(e) => setEditForm({ ...editForm, careerGoal: e.target.value })}
                                    />
                                ) : (
                                    <p className="text-white font-semibold text-lg">{user.onboardingData?.careerGoals?.industry || 'Not specified'}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#1E293B] rounded-xl p-8 shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-3 mb-6">
                            <Code className="text-accent" />
                            <h3 className="text-xl font-bold text-white font-poppins">Current Skills</h3>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {user.onboardingData?.skills?.map((skill, idx) => (
                                <span key={idx} className="bg-gray-800 text-accent border border-accent/20 px-5 py-2.5 rounded-2xl text-sm font-bold shadow-md hover:scale-105 transition-all">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
