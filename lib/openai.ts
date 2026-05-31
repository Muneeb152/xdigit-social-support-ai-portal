import axios from 'axios';

export interface AiSuggestResponse {
  suggestion: string;
}

export interface AiSuggestError {
  error: 'timeout' | 'openai_error' | 'unknown';
  message?: string;
}

export async function getAiSuggestion(
  field: string,
  context: string
): Promise<AiSuggestResponse> {
  const response = await axios.post<AiSuggestResponse>(
    '/api/ai-suggest',
    { field, context },
    { timeout: 20000 }
  );
  return response.data;
}
