import express from 'express';
import User from '../models/User.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// Get User Profile
router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update Skill Status
router.post('/skill-update', authMiddleware, async (req, res) => {
    try {
        const { skill, learned } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const skillIndex = user.userSkills.findIndex(s => s.name === skill);
        let xpGained = 0;

        if (skillIndex > -1) {
            // If already exists and marking as learned for the first time
            if (learned && !user.userSkills[skillIndex].learned) {
                xpGained = 150;
            }
            user.userSkills[skillIndex].learned = learned;
        } else {
            user.userSkills.push({ name: skill, learned });
            if (learned) xpGained = 150;
        }

        if (xpGained > 0) {
            user.xp += xpGained;
            user.level = Math.floor(user.xp / 500) + 1;
        }

        await user.save();
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Complete Roadmap Step
router.post('/roadmap-complete', authMiddleware, async (req, res) => {
    try {
        const { step } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (!user.roadmapProgress.completedSteps.includes(step)) {
            user.roadmapProgress.completedSteps.push(step);
            user.xp += 250;
            user.level = Math.floor(user.xp / 500) + 1;
            await user.save();
        }

        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Update User Profile
router.post('/update', authMiddleware, async (req, res) => {
    try {
        const { name, education, careerGoal, profilePic } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (name) user.name = name;
        if (profilePic) user.profilePic = profilePic;

        if (education) {
            user.onboardingData.education.fieldOfStudy = education;
        }
        if (careerGoal) {
            user.onboardingData.careerGoals.industry = careerGoal;
        }

        await user.save();
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

export default router;
