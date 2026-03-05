import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle2, X } from 'lucide-react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            if (token) {
                const res = await axios.get('http://localhost:5000/api/user/profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(res.data);
            }
        } catch (err) {
            console.error('Error fetching profile:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const updateSkill = async (skill, learned) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/user/skill-update', { skill, learned }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(res.data);
            if (learned) showToast(`${skill} Marked as Learned! +150 XP`);
            return res.data;
        } catch (err) {
            console.error('Error updating skill:', err);
            throw err;
        }
    };

    const completeRoadmapStep = async (step) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/user/roadmap-complete', { step }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(res.data);
            showToast(`Roadmap Step ${step + 1} Completed! +250 XP`);
            return res.data;
        } catch (err) {
            console.error('Error completing roadmap step:', err);
            throw err;
        }
    };

    const updateProfile = async (profileData) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/user/update', profileData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(res.data);
            showToast('Profile Updated Successfully!');
            return res.data;
        } catch (err) {
            console.error('Error updating profile:', err);
            throw err;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <UserContext.Provider value={{
            user,
            setUser,
            loading,
            updateSkill,
            completeRoadmapStep,
            updateProfile,
            fetchProfile,
            logout,
            showToast
        }}>
            {children}

            {/* Global Toast Notification */}
            {toast && (
                <div className="fixed inset-0 pointer-events-none z-[9999] flex items-end justify-end p-8 overflow-hidden">
                    <div className="pointer-events-auto bg-[#1E293B] border-2 border-secondary/50 rounded-2xl shadow-2xl p-4 flex items-center gap-4 min-w-[300px] animate-in slide-in-from-bottom-5 fade-in duration-300">
                        <div className="bg-secondary/20 p-2 rounded-xl text-secondary">
                            <CheckCircle2 size={24} />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-bold text-sm">Success!</h4>
                            <p className="text-gray-400 text-xs font-medium">{toast.message}</p>
                        </div>
                        <button onClick={() => setToast(null)} className="text-gray-500 hover:text-white transition-colors">
                            <X size={16} />
                        </button>
                    </div>
                </div>
            )}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};
