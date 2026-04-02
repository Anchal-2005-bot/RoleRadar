import { Router } from 'express';
import { improveBullets, generateCoverLetter, analyzeSkillGap, generateMockInterview } from '../services/geminiService.js';
const router = Router();
router.post('/improve-bullets', async (req, res) => {
    try {
        const { bullets } = req.body;
        if (!bullets || !Array.isArray(bullets))
            return res.status(400).json({ error: 'Array of bullets is required.' });
        const improved = await improveBullets(bullets);
        res.json({ improved });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.post('/cover-letter', async (req, res) => {
    try {
        const { resumeText, jobDesc, tone, length } = req.body;
        if (!resumeText || !jobDesc)
            return res.status(400).json({ error: 'Resume and Job Desc required.' });
        const letter = await generateCoverLetter(resumeText, jobDesc, tone, length);
        res.json({ letter });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.post('/skill-gap', async (req, res) => {
    try {
        const { userSkills, requiredSkills } = req.body;
        if (!userSkills || !requiredSkills)
            return res.status(400).json({ error: 'User and required skills needed.' });
        const gapAnalysis = await analyzeSkillGap(userSkills, requiredSkills);
        res.json(gapAnalysis);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.post('/mock-interview', async (req, res) => {
    try {
        const { resumeText, jobTitle } = req.body;
        if (!resumeText || !jobTitle)
            return res.status(400).json({ error: 'Resume and job title required.' });
        const interview = await generateMockInterview(resumeText, jobTitle);
        res.json(interview);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
export default router;
