import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000';

export const fetchQuestions = async () => {
  const response = await axios.get(`${API_BASE}/questions`);
  return response.data.questions;
};