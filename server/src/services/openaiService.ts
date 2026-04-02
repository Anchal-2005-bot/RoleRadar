import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function callOpenAI(prompt: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o', // Strictly requested model natively
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.2,
      response_format: { type: 'json_object' }
    });
    return JSON.parse(response.choices[0].message.content || '{}');
  } catch (error: any) {
    console.error('OpenAI Error:', error);
    throw new Error('Failed to generate insights from the Cosmic AI. ' + error.message);
  }
}

export const getAtsScore = async (resumeText: string, jobDescription?: string): Promise<any> => {
  const prompt = `
You are a senior HR expert, ATS system specialist, and career coach with 15+ years experience reviewing 10,000+ resumes. Your analysis is precise, data-driven, and actionable. 
Always respond in valid JSON only.

Analyze the resume for ATS compatibility. 
${jobDescription ? `Compare it against this Job Description:\n${jobDescription}\n` : ''}
Resume Text:
${resumeText}

Return JSON with this exact structure:
{
  "atsScore": 85,
  "breakdown": {
    "keywords": {"score": 90, "found": ["React"], "missing": ["Node.js"]},
    "formatting": {"score": 80, "issues": ["Use standard margins"]},
    "sections": {"score": 100, "present": ["Experience"], "missing": []},
    "length": {"score": 90, "wordCount": 450, "recommendation": "Good length"},
    "fileCompatibility": {"score": 100, "notes": "Parsed successfully"}
  },
  "passedChecks": ["Good keyword density"],
  "failedChecks": ["Missing contact info"],
  "criticalIssues": []
}
`;

  return await callOpenAI(prompt);
};

export const getJobMatch = async (resumeText: string, jobDescription: string): Promise<any> => {
  const prompt = `
You are a senior HR expert. Compare the resume to the job description.
Resume:
${resumeText}
Job Description:
${jobDescription}

Return JSON with this exact structure:
{
  "matchScore": 75,
  "matchedSkills": ["JavaScript"],
  "missingSkills": ["Python"],
  "matchedKeywords": ["Agile"],
  "missingKeywords": ["AWS"],
  "experienceMatch": {"score": 80, "notes": "Solid experience"},
  "educationMatch": {"score": 100, "notes": "Meets requirements"},
  "summary": "Strong candidate."
}
`;
  return await callOpenAI(prompt);
};

export const getContentQuality = async (resumeText: string): Promise<any> => {
  const prompt = `
You are a senior HR expert. Analyze the content quality and impact of the resume.
Resume:
${resumeText}

Return JSON with this exact structure:
{
  "contentScore": 4, // out of 5
  "impactScore": 85, // out of 100
  "strengths": ["Strong verbs"],
  "improvements": ["Quantify results"],
  "suggestions": [
    {
      "original": "Worked on a web app",
      "improved": "Developed a full-stack web application increasing user retention by 15%",
      "reason": "Quantified impact"
    }
  ]
}
`;
  return await callOpenAI(prompt);
};

export const improveBullets = async (bullets: string[]): Promise<any> => {
  const prompt = `
You are an expert career coach. Rewrite the following resume bullets to be more impactful, using action verbs and quantified metrics where possible.
Bullets: ${JSON.stringify(bullets)}
Return JSON with this exact structure:
{
  "results": [
    { "original": "original bullet", "improved": "improved bullet" }
  ]
}
`;
  return await callOpenAI(prompt);
};

export const generateCoverLetter = async (resumeText: string, jobDesc: string, tone: string, length: string): Promise<any> => {
  const prompt = `
You are an expert career coach. Write a cover letter.
Tone: ${tone}
Length: ${length}
Resume: ${resumeText}
Job Desc: ${jobDesc}

Return JSON with this exact structure:
{
  "coverLetter": "Dear Hiring Manager..."
}
`;
  return await callOpenAI(prompt);
};

export const analyzeSkillGap = async (userSkills: string[], requiredSkills: string[]): Promise<any> => {
  const prompt = `
Compare these skills and analyze gaps.
User Skills: ${JSON.stringify(userSkills)}
Required Skills: ${JSON.stringify(requiredSkills)}

Return JSON with this exact structure:
{
  "missingSkills": [
    { "skill": "React", "priority": "Critical", "resources": ["Link 1"] }
  ]
}
`;
  return await callOpenAI(prompt);
};

export const generateMockInterview = async (resumeText: string, jobTitle: string): Promise<any> => {
  const prompt = `
Generate 10 mock interview questions based on the resume and job title ${jobTitle}.
Resume: ${resumeText}

Return JSON with this exact structure:
{
  "questions": [
    { "category": "Behavioral", "question": "Tell me about...", "tips": "Use STAR method." }
  ]
}
`;
  return await callOpenAI(prompt);
};
