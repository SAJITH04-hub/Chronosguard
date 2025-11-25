import { GoogleGenAI } from "@google/genai";

// NOTE: In a real production app, you would never expose the key on the client.
// This is for demonstration within the constraints of the prompt environment.
const API_KEY = process.env.API_KEY || ''; 

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateSmartMetadata = async (fileName: string, fileSize: number) => {
  if (!API_KEY) {
    return {
      title: fileName.split('.')[0],
      description: "Auto-generated description not available (Missing API Key).",
      tags: ["Electronic", "Demo"]
    };
  }

  try {
    const prompt = `
      I am uploading an audio file to a Web3 IP protection platform called ChronosGuard.
      The file name is "${fileName}" and the size is ${fileSize} bytes.
      
      Please generate a creative, professional title and a short description (2 sentences) for this audio asset. 
      Also provide 3 genre tags.
      
      Return ONLY valid JSON in this format:
      {
        "title": "String",
        "description": "String",
        "tags": ["String", "String", "String"]
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      title: fileName.split('.')[0],
      description: "A unique audio composition stamped on ChronosGuard.",
      tags: ["Audio", "Blockchain", "Original"]
    };
  }
};

export const analyzeLicenseLegal = async (type: string, duration: number) => {
    if (!API_KEY) return "Standard ChronosGuard Licensing Terms apply.";

    try {
        const prompt = `
            Write a very short (1 sentence) legal summary for a ${type} license valid for ${duration} days.
            Sound authoritative but clear.
        `;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (e) {
        return "Standard ChronosGuard Licensing Terms apply.";
    }
}