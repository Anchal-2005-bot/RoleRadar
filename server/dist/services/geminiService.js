import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
// Use gemini-1.5-pro or gemini-1.5-flash which support system instructions and JSON structure natively
const model = genAI.getGenerativeModel({
    model: 'gemini-1.5-flash',
});
async function callGemini(prompt, schema) {
    try {
        const result = await model.generateContent({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
                temperature: 0.2,
                responseMimeType: "application/json",
                responseSchema: schema,
            }
        });
        // Attempt to extract the JSON response from the text
        const responseText = result.response.text();
        return JSON.parse(responseText);
    }
    catch (error) {
        console.error('Gemini Error:', error);
        throw new Error('Failed to generate insights from the Cosmic AI. ' + error.message);
    }
}
export const getAtsScore = async (resumeText, jobDescription) => {
    const prompt = `
You are a senior HR expert, ATS system specialist, and career coach with 15+ years experience reviewing 10,000+ resumes. Your analysis is precise, data-driven, and actionable.

Analyze the resume for ATS compatibility. 
${jobDescription ? `Compare it against this Job Description:\n${jobDescription}\n` : ''}
Resume Text:
${resumeText}
`;
    const schema = {
        type: SchemaType.OBJECT,
        properties: {
            atsScore: { type: SchemaType.INTEGER },
            breakdown: {
                type: SchemaType.OBJECT,
                properties: {
                    keywords: {
                        type: SchemaType.OBJECT,
                        properties: {
                            score: { type: SchemaType.INTEGER },
                            found: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                            missing: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
                        }
                    },
                    formatting: {
                        type: SchemaType.OBJECT,
                        properties: {
                            score: { type: SchemaType.INTEGER },
                            issues: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
                        }
                    },
                    sections: {
                        type: SchemaType.OBJECT,
                        properties: {
                            score: { type: SchemaType.INTEGER },
                            present: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                            missing: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
                        }
                    },
                    length: {
                        type: SchemaType.OBJECT,
                        properties: {
                            score: { type: SchemaType.INTEGER },
                            wordCount: { type: SchemaType.INTEGER },
                            recommendation: { type: SchemaType.STRING }
                        }
                    },
                    fileCompatibility: {
                        type: SchemaType.OBJECT,
                        properties: {
                            score: { type: SchemaType.INTEGER },
                            notes: { type: SchemaType.STRING }
                        }
                    }
                }
            },
            passedChecks: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            failedChecks: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            criticalIssues: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
        },
        required: ["atsScore", "breakdown", "passedChecks", "failedChecks", "criticalIssues"]
    };
    return await callGemini(prompt, schema);
};
export const getJobMatch = async (resumeText, jobDescription) => {
    const prompt = `
You are a senior HR expert. Compare the resume to the job description.
Resume:
${resumeText}
Job Description:
${jobDescription}
`;
    const schema = {
        type: SchemaType.OBJECT,
        properties: {
            matchScore: { type: SchemaType.INTEGER },
            matchedSkills: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            missingSkills: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            matchedKeywords: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            missingKeywords: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            experienceMatch: {
                type: SchemaType.OBJECT,
                properties: {
                    score: { type: SchemaType.INTEGER },
                    notes: { type: SchemaType.STRING }
                }
            },
            educationMatch: {
                type: SchemaType.OBJECT,
                properties: {
                    score: { type: SchemaType.INTEGER },
                    notes: { type: SchemaType.STRING }
                }
            },
            summary: { type: SchemaType.STRING }
        },
        required: ["matchScore", "matchedSkills", "missingSkills", "matchedKeywords", "missingKeywords", "experienceMatch", "educationMatch", "summary"]
    };
    return await callGemini(prompt, schema);
};
export const getContentQuality = async (resumeText) => {
    const prompt = `
You are a senior HR expert. Analyze the content quality and impact of the resume.
Resume:
${resumeText}
`;
    const schema = {
        type: SchemaType.OBJECT,
        properties: {
            contentScore: { type: SchemaType.INTEGER, description: "Score out of 5" },
            impactScore: { type: SchemaType.INTEGER, description: "Score out of 100" },
            strengths: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            improvements: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            suggestions: {
                type: SchemaType.ARRAY,
                items: {
                    type: SchemaType.OBJECT,
                    properties: {
                        original: { type: SchemaType.STRING },
                        improved: { type: SchemaType.STRING },
                        reason: { type: SchemaType.STRING }
                    }
                }
            }
        },
        required: ["contentScore", "impactScore", "strengths", "improvements", "suggestions"]
    };
    return await callGemini(prompt, schema);
};
export const improveBullets = async (bullets) => {
    const prompt = `
You are a professional resume writer.
Rewrite the following resume bullet points to make them:
- Impact-driven
- Quantified (add numbers/metrics where possible)
- Action-oriented (start with strong verbs)
- Concise and ATS-friendly

Maintain the original meaning but improve clarity and professionalism.

Input:
${JSON.stringify(bullets)}

Output:
Improved bullet points in a clean list format.
`;
    const schema = {
        type: SchemaType.OBJECT,
        properties: {
            results: {
                type: SchemaType.ARRAY,
                items: {
                    type: SchemaType.OBJECT,
                    properties: {
                        original: { type: SchemaType.STRING },
                        improved: { type: SchemaType.STRING }
                    }
                }
            }
        },
        required: ["results"]
    };
    return await callGemini(prompt, schema);
};
export const generateCoverLetter = async (resumeText, jobDesc, tone, length) => {
    const prompt = `
You are an expert career assistant.

Generate a personalized cover letter based on:
- Job role / Company: ${jobDesc}
- Candidate details: ${resumeText}
- Tone Strategy: ${tone}
- Length Constraint: ${length}

The cover letter should:
- Be professional and engaging
- Highlight relevant skills and experience
- Align with the job description
- Be 200–300 words
- Include a strong opening and closing

Output only the final cover letter.
`;
    const schema = {
        type: SchemaType.OBJECT,
        properties: {
            coverLetter: { type: SchemaType.STRING }
        },
        required: ["coverLetter"]
    };
    return await callGemini(prompt, schema);
};
export const analyzeSkillGap = async (userSkills, requiredSkills) => {
    const prompt = `
Compare these skills and analyze gaps.
User Skills: ${JSON.stringify(userSkills)}
Required Skills: ${JSON.stringify(requiredSkills)}
`;
    const schema = {
        type: SchemaType.OBJECT,
        properties: {
            missingSkills: {
                type: SchemaType.ARRAY,
                items: {
                    type: SchemaType.OBJECT,
                    properties: {
                        skill: { type: SchemaType.STRING },
                        priority: { type: SchemaType.STRING },
                        resources: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } }
                    }
                }
            }
        },
        required: ["missingSkills"]
    };
    return await callGemini(prompt, schema);
};
export const generateMockInterview = async (resumeText, jobTitle) => {
    const prompt = `
You are a technical interviewer.

Conduct a mock interview for the role: ${jobTitle}.

Candidate Profile/Resume:
${resumeText}

Instructions:
- Ask one question at a time
- Wait for the candidate's response
- Provide feedback after each answer
- Ask a mix of technical + behavioral questions
- Gradually increase difficulty

Start with a simple introductory question.
`;
    const schema = {
        type: SchemaType.OBJECT,
        properties: {
            questions: {
                type: SchemaType.ARRAY,
                items: {
                    type: SchemaType.OBJECT,
                    properties: {
                        category: { type: SchemaType.STRING },
                        question: { type: SchemaType.STRING },
                        tips: { type: SchemaType.STRING }
                    }
                }
            }
        },
        required: ["questions"]
    };
    return await callGemini(prompt, schema);
};
