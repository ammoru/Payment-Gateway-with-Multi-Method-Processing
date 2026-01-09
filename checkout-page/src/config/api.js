const getApiUrl = () => {
  // In Docker, use api service name on port 8000
  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
    return 'http://api:8000';
  }
  // For local development, use localhost
  return process.env.REACT_APP_API_URL || 'http://localhost:8000';
};

export const API_BASE_URL = getApiUrl();

export const apiCall = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  if (!response.ok) {
    const error = await response.json();
    throw error;
  }

  return response.json();
};

export default apiCall;
