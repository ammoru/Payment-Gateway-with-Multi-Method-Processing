export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const apiCall = async (endpoint, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  const auth = localStorage.getItem('auth');
  if (auth) {
    const authData = JSON.parse(auth);
    headers['X-Api-Key'] = authData.api_key;
    headers['X-Api-Secret'] = authData.api_secret;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json();
    throw error;
  }

  return response.json();
};

export default apiCall;
