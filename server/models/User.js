import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profileCompleted: { type: Boolean, default: false },
    onboardingData: {
        education: {
            currentLevel: String,
            fieldOfStudy: String,
            college: String
        },
        interests: [String],
        skills: [String],
        careerGoals: {
            workStyle: String,
            industry: String,
            experienceLevel: String
        },
        resumeUrl: String
    },
    aiReport: {
        career_matches: [{
            career: String,
            score: Number
        }],
        skill_gap: [String],
        recommended_courses: [String],
        learning_roadmap: [String]
    },
    userSkills: [{
        name: String,
        learned: { type: Boolean, default: false }
    }],
    roadmapProgress: {
        completedSteps: { type: [Number], default: [] }
    },
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    profilePic: String
}, { timestamps: true });

export default mongoose.model('User', userSchema);
