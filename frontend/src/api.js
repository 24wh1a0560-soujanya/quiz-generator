import axios from 'axios';

const API_BASE = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 120000, // 2 minutes for quiz generation
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Upload a PowerPoint file to extract slide text.
 * @param {File} file - The .pptx file to upload
 * @returns {Promise<{slideCount: number, content: string}>}
 */
export async function uploadPPT(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post(`${API_BASE}/upload-ppt`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    timeout: 30000,
  });

  return response.data;
}

/**
 * Generate quiz questions from extracted content.
 * @param {string} content - Extracted slide text
 * @param {string} difficulty - 'simple', 'medium', or 'complex'
 * @param {number} questionCount - Number of questions (5-30)
 * @returns {Promise<{questions: Array}>}
 */
export async function generateQuiz(content, difficulty, questionCount) {
  const response = await api.post('/generate-quiz', {
    content,
    difficulty,
    questionCount,
  });

  return response.data;
}

export default api;