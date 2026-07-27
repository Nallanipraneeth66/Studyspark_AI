import { GoogleGenAI } from '@google/genai';

const TIMEOUT_MS = 30000;

let aiClient = null;

function getClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw Object.assign(new Error('GEMINI_API_KEY is not configured'), { statusCode: 500, code: 'CONFIG_ERROR' });
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

export async function callGemini(prompt, responseSchema) {
  const client = getClient();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await client.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema,
      },
      signal: controller.signal,
    });

    const text = response.text;

    if (!text || text.trim().length === 0) {
      throw Object.assign(new Error('AI returned an empty response'), { statusCode: 502, code: 'EMPTY_RESPONSE' });
    }

    try {
      return JSON.parse(text);
    } catch (parseError) {
      throw Object.assign(new Error('AI returned malformed JSON'), { statusCode: 502, code: 'MALFORMED_JSON' });
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      throw Object.assign(new Error('AI request timed out after 30 seconds'), { statusCode: 504, code: 'TIMEOUT' });
    }
    if (error.statusCode) throw error;
    throw Object.assign(new Error(`AI service error: ${error.message}`), { statusCode: 502, code: 'AI_ERROR' });
  } finally {
    clearTimeout(timeout);
  }
}
