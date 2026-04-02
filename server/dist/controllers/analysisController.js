import { getAtsScore, getJobMatch, getContentQuality } from '../services/geminiService.js';
export const analyzeResumeEndpoint = async (req, res) => {
    try {
        const { resumeText, jobDescription, userId } = req.body;
        if (!resumeText) {
            return res.status(400).json({ error: 'Resume text is required for analysis.' });
        }
        const [atsAnalysis, jobMatch, contentQuality] = await Promise.all([
            getAtsScore(resumeText, jobDescription),
            jobDescription ? getJobMatch(resumeText, jobDescription) : Promise.resolve(null),
            getContentQuality(resumeText)
        ]);
        // Construct the full analysis object
        const results = {
            overallScore: Math.round(((atsAnalysis.atsScore || 0) + (jobMatch?.matchScore || atsAnalysis.atsScore) + (contentQuality.impactScore || 0)) / 3),
            ats: atsAnalysis,
            match: jobMatch,
            content: contentQuality,
            createdAt: new Date().toISOString()
        };
        return res.status(200).json(results);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to complete orbital analysis.', details: err.message });
    }
};
