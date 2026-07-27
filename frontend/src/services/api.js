const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';
const TIMEOUT_MS = 35000; // Slightly longer than backend timeout

class ApiError extends Error {
  constructor(message, code, statusCode) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

async function apiRequest(endpoint, body, signal) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  if (signal) {
    signal.addEventListener('abort', () => controller.abort());
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new ApiError(
        data.error?.message || 'Something went wrong. Please try again.',
        data.error?.code || 'UNKNOWN_ERROR',
        response.status,
      );
    }

    return data.data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === 'AbortError') {
      throw new ApiError('Request was cancelled or timed out.', 'TIMEOUT', 408);
    }
    throw new ApiError(
      'Unable to connect to the server. Please check your connection and try again.',
      'NETWORK_ERROR',
      0,
    );
  } finally {
    clearTimeout(timeout);
  }
}

export function generateFlashcards(topic, difficulty, count, signal) {
  return apiRequest('/generate-flashcards', { topic, difficulty, count }, signal);
}

export function generateQuiz(topic, difficulty, count, signal) {
  return apiRequest('/generate-quiz', { topic, difficulty, count }, signal);
}
