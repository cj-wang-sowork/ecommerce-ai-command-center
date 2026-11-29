import { GoogleGenAI } from "@google/genai";
import { MasterPersona, VisualIdentity } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generatePostContent = async (
    productName: string, 
    tone: string, 
    brandName: string,
    brandDesc: string,
    usp: string,
    mot: string,
    language: string = 'zh-TW',
    visualIdentity?: VisualIdentity
): Promise<{ text: string, imagePrompt?: string }> => {
  if (!apiKey) return { text: "API Key missing. Please configure process.env.API_KEY." };
  
  const langInstruction = language === 'zh-TW' 
    ? "Output ONLY in Traditional Chinese (Taiwan)." 
    : "Output in English.";

  try {
    const textPrompt = `Act as a social media manager for the brand "${brandName}".
      Brand Description: ${brandDesc}
      
      Task: Write a social media post for our product "${productName}". 
      Tone: ${tone}. 
      
      CRITICAL REQUIREMENTS:
      1. Highlight this specific Unique Selling Proposition (USP): "${usp}".
      2. Focus on this specific Moment of Truth (MOT) where the consumer uses it: "${mot}".
      3. Format: Catchy headline, engaging body text, 3 relevant hashtags.
      ${langInstruction}`;

    const textResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: textPrompt,
    });

    let imagePrompt = "";
    if (visualIdentity) {
        const visualPrompt = `Create a high-quality product photography prompt for "${productName}".
        Style keywords: ${visualIdentity.styleKeywords.join(', ')}.
        Primary Brand Color: ${visualIdentity.primaryColor}.
        Mood: ${tone}.
        Setting: Based on the moment "${mot}".
        The image should be suitable for Instagram.`;
        
        const imgResponse = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: visualPrompt,
        });
        imagePrompt = imgResponse.text || "";
    }

    return { 
        text: textResponse.text || "Failed to generate content.",
        imagePrompt: imagePrompt
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Error connecting to AI service." };
  }
};

export const generateMarketingAngles = async (
  productName: string,
  brandName: string,
  brandDesc: string,
  language: string = 'zh-TW'
): Promise<{ usps: string[], mots: string[] }> => {
  if (!apiKey) return { usps: [], mots: [] };

  const langInstruction = language === 'zh-TW' 
    ? "Output ONLY in Traditional Chinese (Taiwan)." 
    : "Output in English.";

  try {
    const prompt = `Analyze the product "${productName}" for the brand "${brandName}" (${brandDesc}).
    
    Generate 2 lists:
    1. 3 distinct "Unique Selling Propositions" (USPs). Short, punchy, persuasive.
    2. 3 distinct "Moments of Truth" (MOTs) - specific scenarios/emotions when the user realizes they love the product.
    
    Format: Return ONLY a valid JSON object.
    Structure: { "usps": ["usp1", "usp2", "usp3"], "mots": ["mot1", "mot2", "mot3"] }
    ${langInstruction}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });

    const json = JSON.parse(response.text || '{}');
    return {
      usps: json.usps || [],
      mots: json.mots || []
    };
  } catch (error) {
    console.error("Analysis Error:", error);
    return { usps: [], mots: [] };
  }
};

export const brainstormCampaignIdeas = async (goal: string, persona: MasterPersona, language: string = 'zh-TW'): Promise<string> => {
  if (!apiKey) return "API Key missing.";

  const langInstruction = language === 'zh-TW' 
    ? "Output ONLY in Traditional Chinese (Taiwan)." 
    : "Output in English.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Act as ${persona}. 
      Brainstorm 3 unique marketing campaign concepts for an e-commerce brand with the goal: "${goal}".
      Be concise. 
      Format as a list of bullet points.
      ${langInstruction}`,
    });
    return response.text || "Failed to generate ideas.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error brainstorming ideas.";
  }
};

export const generateReply = async (message: string, sentiment: string, language: string = 'zh-TW'): Promise<string> => {
  if (!apiKey) return "API Key missing.";

  const langInstruction = language === 'zh-TW' 
    ? "Output ONLY in Traditional Chinese (Taiwan)." 
    : "Output in English.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a friendly, professional reply to this customer message: "${message}".
      The customer sentiment is detected as: ${sentiment}.
      Keep it under 200 characters.
      ${langInstruction}`,
    });
    return response.text || "Failed to generate reply.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating reply.";
  }
};

export const analyzeBrandUSP = async (input: string, inputType: 'text'|'url'|'photo', language: string = 'zh-TW'): Promise<string> => {
  if (!apiKey) return "Simulated Analysis Result...";
   const langInstruction = language === 'zh-TW' 
    ? "Output ONLY in Traditional Chinese (Taiwan)." 
    : "Output in English.";
  
  try {
    const context = inputType === 'url' ? `(Context derived from URL content: ${input})` : 
                    inputType === 'photo' ? `(Context derived from Image description: ${input})` :
                    `"${input}"`;

    const prompt = `Analyze the following brand/product input: ${context}. 
    
    Conduct a "Golden Triangle Analysis":
    1. What Consumers Desperately Want (Desire).
    2. What Competitors Cannot Provide (Moat).
    3. What We Can Provide (Strength).

    Based on this intersection, provide 3 Distinct Strategic Options.
    
    Format each option EXACTLY as follows:
    ## Option [1/2/3]: [Short Strategy Name]
    **Brand Story:** [A short, emotionally resonant story for the brand owner to tell].
    **Uniqueness Score:** [0-100]
    **Why Competitors Can't Copy:** [Reason]
    **Why Consumers Want It:** [Reason]
    
    Tone: Speak like a seasoned E-commerce Consultant talking to a business owner. Direct, insightful, and results-oriented.
    ${langInstruction}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Failed to analyze USP.";
  } catch (error) {
    return "AI Analysis failed.";
  }
}

export const analyzeProductImport = async (url: string): Promise<string> => {
    // Simulated function as we can't really crawl shopee here
    return new Promise(resolve => setTimeout(() => resolve("success"), 2000));
}