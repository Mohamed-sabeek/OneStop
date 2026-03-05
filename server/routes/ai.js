import express from 'express';
import User from '../models/User.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Python Service URL
const PYTHON_AI_URL = process.env.PYTHON_AI_URL || 'http://127.0.0.1:8000';

router.post('/analyze-profile', authMiddleware, async (req, res) => {
    try {
        const { education, interests, skills, careerGoals } = req.body;

        // Fetch the user
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Save onboarding data
        user.onboardingData = { education, interests, skills, careerGoals };

        // Call Python AI Service
        // We use dynamic import for node-fetch if using older Node without global fetch
        // But since Node 18+ has native fetch, we can use it directly
        const aiResponse = await fetch(`${PYTHON_AI_URL}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                education,
                interests,
                skills,
                careerGoals
            })
        });

        if (!aiResponse.ok) {
            throw new Error(`Python AI service responded with status: ${aiResponse.status}`);
        }

        const aiReport = await aiResponse.json();

        // Update User with AI Report and Profile Status
        user.aiReport = aiReport;
        user.profileCompleted = true;

        await user.save();

        res.json({
            message: 'Profile analyzed successfully',
            user: {
                id: user._id,
                name: user.name,
                profileCompleted: user.profileCompleted,
                aiReport: user.aiReport
            }
        });

    } catch (err) {
        console.error('AI Analysis Error:', err);
        res.status(500).json({ message: 'Error analyzing profile', error: err.message });
    }
});

export default router;
