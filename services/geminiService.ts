
import { GoogleGenAI, Type } from "@google/genai";
import type { MathProblem } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development and will show an error on the page.
  // In a real production environment, the key should be securely set.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const problemSchema = {
  type: Type.OBJECT,
  properties: {
    question: {
      type: Type.STRING,
      description: "Le texte du problème.",
    },
    options: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: "Un tableau de 4 réponses possibles (chaînes de caractères), incluant la bonne réponse. Les options doivent être des chaînes de caractères.",
    },
    answer: {
      type: Type.STRING,
      description: "La bonne réponse, qui doit être l'une des options.",
    },
    explanation: {
      type: Type.STRING,
      description: "Une brève explication étape par étape pour résoudre le problème, dans le style de Sensei Wu.",
    },
  },
  required: ["question", "options", "answer", "explanation"],
};

export const generateNinjagoProblem = async (topic: string, subtopic: string): Promise<MathProblem> => {
  if (!API_KEY) {
    throw new Error("La clé API n'est pas configurée. Impossible de contacter le Maître de la Sagesse (Gemini).");
  }

  try {
    const prompt = `Génère un problème de mathématiques de niveau 6ème sur le sujet "${topic}", en se concentrant spécifiquement sur "${subtopic}". Le problème doit mettre en scène des personnages, des lieux ou des objets de l'univers Ninjago. La difficulté doit être appropriée pour un élève qui n'utilise pas de calculatrice. Fournis une réponse correcte et trois réponses incorrectes plausibles. La réponse doit être en français.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: problemSchema,
        temperature: 0.9,
      },
    });

    const jsonText = response.text.trim();
    const parsedProblem = JSON.parse(jsonText);
    
    // Basic validation
    if (!parsedProblem.question || !Array.isArray(parsedProblem.options) || parsedProblem.options.length !== 4 || !parsedProblem.answer) {
      throw new Error("La réponse de l'API est malformée.");
    }
    
    return parsedProblem as MathProblem;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Erreur de communication avec l'Oracle de Gemini: ${error.message}`);
    }
    throw new Error("Une erreur inconnue est survenue lors de la génération du problème.");
  }
};
