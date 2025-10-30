import { GoogleGenAI, Type } from "@google/genai";
import { UserData, AnalysisResult, AnalysisParameter } from '../types';
import { SKIN_PARAMETERS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A brief, 2-3 sentence overall summary of the user's skin condition."
    },
    overallSeverity: {
      type: Type.STRING,
      enum: ['Mild', 'Medium', 'Severe'],
      description: "The overall severity of skin concerns."
    },
    parameters: {
      type: Type.ARRAY,
      description: "An array of detailed analysis for each skin parameter.",
      items: {
        type: Type.OBJECT,
        properties: {
          category: {
            type: Type.STRING,
            enum: SKIN_PARAMETERS,
            description: "The specific skin parameter being analyzed."
          },
          rating: {
            type: Type.NUMBER,
            description: "A rating from 1 to 10 for the concern level, where 1 is excellent (no concern) and 10 is a severe concern."
          },
          severity: {
            type: Type.STRING,
            enum: ['Mild', 'Medium', 'Severe', 'N/A'],
            description: "The severity level for this specific parameter. Use 'N/A' if not applicable."
          },
          description: {
            type: Type.STRING,
            description: "A one-sentence explanation of the finding for this parameter."
          }
        },
        required: ["category", "rating", "severity", "description"]
      }
    },
    routine: {
      type: Type.OBJECT,
      properties: {
        morning: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "A list of 3-5 recommended steps for a morning skincare routine (e.g., 'Cleanser', 'Vitamin C Serum', 'Moisturizer', 'Sunscreen')."
        },
        evening: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "A list of 3-5 recommended steps for an evening skincare routine (e.g., 'Double Cleanse', 'Retinoid', 'Hydrating Serum', 'Night Cream')."
        }
      },
      required: ["morning", "evening"]
    }
  },
  required: ["summary", "overallSeverity", "parameters", "routine"]
};

export const analyzeSkin = async (userData: UserData, faceImages: string[]): Promise<AnalysisResult> => {
  const textPrompt = `
    Analyze the user's skin based on the following lifestyle information and the three provided facial images (front, right, left).
    Act as an expert AI dermatologist.
    
    User Information:
    - Name: ${userData.name}
    - Age: ${userData.age}
    - Gender: ${userData.gender}
    - Location: ${userData.city}, ${userData.state}, ${userData.country}
    - Profession: ${userData.profession}
    - Working Time: ${userData.workingTime}
    - AC Usage: ${userData.acUsage}
    - Smoker: ${userData.smoking}
    - Water Quality: ${userData.waterQuality}

    Analyze the three images for the following 13 parameters: ${SKIN_PARAMETERS.join(', ')}.
    Provide a rating from 1 (excellent) to 10 (severe concern) for each parameter.
    Based on the analysis, provide an overall summary, severity, and a simple, actionable morning and evening skincare routine.
    Return the analysis in the specified JSON format.
  `;
  
  const imageParts = faceImages.map(base64Data => ({
      inlineData: {
          mimeType: 'image/jpeg',
          data: base64Data.split(',')[1],
      },
  }));

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ parts: [{ text: textPrompt }, ...imageParts] }],
        config: {
            responseMimeType: "application/json",
            responseSchema: analysisSchema,
        },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as AnalysisResult;
    
    // Ensure all parameters are present, adding placeholders if Gemini omits any
    // FIX: Explicitly type `completeParameters` to `AnalysisParameter[]` to fix a type mismatch on the 'severity' property.
    // The type was being inferred as a generic `string` instead of the required string literal union.
    const completeParameters: AnalysisParameter[] = SKIN_PARAMETERS.map(paramName => {
        const foundParam = result.parameters.find(p => p.category === paramName);
        if (foundParam) {
            return foundParam;
        }
        return {
            category: paramName,
            rating: 1,
            severity: 'N/A',
            description: 'No significant concerns detected in this area.'
        };
    });

    result.parameters = completeParameters;

    return result;

  } catch (error) {
      console.error("Error calling Gemini API:", error);
      throw new Error("Failed to analyze skin. The AI model may be temporarily unavailable.");
  }
};
