// Gemini AI integration for CV and Biodata generation
// Using Gemini API - user will add API key later via environment variable

interface GeminiRequest {
  contents: Array<{
    role: string;
    parts: Array<{ text: string }>;
  }>;
  generationConfig?: {
    temperature?: number;
    topK?: number;
    topP?: number;
    maxOutputTokens?: number;
  };
}

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{ text: string }>;
    };
  }>;
}

export async function generateWithGemini(prompt: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    // Return a placeholder message if API key is not configured
    return JSON.stringify({
      summary: "Professional summary will be generated here once Gemini API key is configured.",
      skills: ["Skill 1", "Skill 2", "Skill 3"],
      experience: ["Experience details will appear here"],
      education: ["Education details will appear here"]
    });
  }

  try {
    const request: GeminiRequest = {
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 2048,
      }
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data: GeminiResponse = await response.json();
    return data.candidates[0]?.content?.parts[0]?.text || '';
  } catch (error) {
    console.error('Gemini API error:', error);
    // Return placeholder on error
    return JSON.stringify({
      summary: "Error generating content. Please check your API key configuration.",
      skills: [],
      experience: [],
      education: []
    });
  }
}

export async function generateCVContent(data: any): Promise<any> {
  const prompt = `Generate professional CV content based on the following information. Return ONLY a valid JSON object with these fields: summary, skills (array), experience (array), education (array).

Information:
- Full Name: ${data.fullName || 'Not provided'}
- Email: ${data.email || 'Not provided'}
- Phone: ${data.phone || 'Not provided'}
- Current Summary: ${data.summary || 'Not provided'}
- Experience: ${data.experience || 'Not provided'}
- Education: ${data.education || 'Not provided'}
- Skills: ${data.skills || 'Not provided'}

Generate enhanced, professional content that is suitable for a resume. Make it concise and impactful.`;

  const result = await generateWithGemini(prompt);
  
  try {
    return JSON.parse(result);
  } catch {
    // Fallback if parsing fails
    return {
      summary: data.summary || "Professional with diverse experience and strong skill set.",
      skills: data.skills ? data.skills.split(',').map((s: string) => s.trim()) : [],
      experience: data.experience ? [data.experience] : [],
      education: data.education ? [data.education] : []
    };
  }
}

export async function generateBiodataContent(data: any): Promise<any> {
  const prompt = `Generate professional biodata content based on the following information. Return ONLY a valid JSON object with these fields: summary, personalDetails (object), professionalInfo (object), familyInfo (object).

Information:
- Full Name: ${data.fullName || 'Not provided'}
- Email: ${data.email || 'Not provided'}
- Phone: ${data.phone || 'Not provided'}
- Date of Birth: ${data.dateOfBirth || 'Not provided'}
- Gender: ${data.gender || 'Not provided'}
- Marital Status: ${data.maritalStatus || 'Not provided'}
- Religion: ${data.religion || 'Not provided'}
- Occupation: ${data.occupation || 'Not provided'}
- Address: ${data.address || 'Not provided'}
- Family Details: ${data.familyDetails || 'Not provided'}

Generate well-structured biodata content suitable for formal presentations.`;

  const result = await generateWithGemini(prompt);
  
  try {
    return JSON.parse(result);
  } catch {
    // Fallback if parsing fails
    return {
      summary: "Personal biodata information",
      personalDetails: {
        name: data.fullName,
        dateOfBirth: data.dateOfBirth,
        gender: data.gender,
        maritalStatus: data.maritalStatus
      },
      professionalInfo: {
        occupation: data.occupation
      },
      familyInfo: {
        details: data.familyDetails
      }
    };
  }
}
