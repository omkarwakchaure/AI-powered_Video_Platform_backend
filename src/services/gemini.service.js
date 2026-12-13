import { GoogleGenerativeAI } from '@google/generative-ai';
import { getRequiredEnv } from '../config/env.js';

export const generationConfig = {
  maxOutputTokens: 8192,
  thinkingConfig: { thinkingBudget: 0 },
};

const MODEL_FALLBACK_CHAIN = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'];

export const callGeminiWithFallback = async (prompt) => {
  const genAI = new GoogleGenerativeAI(getRequiredEnv('GEMINI_API_KEY'));
  let lastError;

  for (const modelName of MODEL_FALLBACK_CHAIN) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig,
      });

      console.log(`Trying model: ${modelName}`);
      const result = await model.generateContent(prompt);

      console.log(`Success with model: ${modelName}`);
      return result;
    } catch (error) {
      lastError = error;

      if (error.status === 429) {
        console.log(`Quota exceeded for ${modelName}, trying next model...`);
        continue;
      }

      throw error;
    }
  }

  throw lastError;
};
