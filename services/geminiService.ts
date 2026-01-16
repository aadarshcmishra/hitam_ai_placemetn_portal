import { GoogleGenAI, Type } from "@google/genai";
import { StudentProfile, Drive } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key is missing!");
    // In a real app, handle this gracefully. For now, we assume it's injected.
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

// Parse raw resume text into structured data
export const parseResumeWithGemini = async (text: string): Promise<Partial<StudentProfile>> => {
  const ai = getAiClient();
  if (!ai) throw new Error("AI Client not initialized");

  const prompt = `
    Analyze the following resume text and extract the structured data.
    If the GPA is not explicitly mentioned, estimate it based on grades if possible, or return 0.
    
    Resume Text:
    ${text}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            email: { type: Type.STRING },
            gpa: { type: Type.NUMBER },
            skills: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            projects: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            experienceSummary: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Error parsing resume:", error);
    throw error;
  }
};

// Calculate match score and reasoning between a student and a drive/opportunity
export const calculateMatchWithGemini = async (student: StudentProfile, drive: Drive): Promise<{ score: number; reasoning: string }> => {
  const ai = getAiClient();
  if (!ai) throw new Error("AI Client not initialized");

  const prompt = `
    Role: Career Guidance AI.
    Task: Evaluate the suitability of a student for a specific opportunity (Job, Exam, Event, etc.).
    
    Student Profile:
    - Skills: ${student.skills.join(', ')}
    - GPA: ${student.gpa}
    - Experience: ${student.experienceSummary}
    - Projects: ${student.projects.join(', ')}

    Opportunity Details:
    - Type: ${drive.category} (${drive.type})
    - Title: ${drive.role}
    - Organizer/Company: ${drive.companyName}
    - Required Skills/Topics: ${drive.requiredSkills.join(', ')}
    - Description: ${drive.description}
    - Min GPA: ${drive.eligibility.minGpa}

    Output:
    Provide a match score (0-100) and a concise reasoning (max 2 sentences).
    - For Jobs/Internships: Focus on skills and GPA match.
    - For Exams: Focus on eligibility (batch/branch) and relevance of syllabus to student's skills.
    - For Events/Workshops: Focus on relevance to student's interests/skills.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            reasoning: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return { score: 0, reasoning: "Could not analyze match." };
  } catch (error) {
    console.error("Error calculating match:", error);
    return { score: 0, reasoning: "AI Service Unavailable." };
  }
};