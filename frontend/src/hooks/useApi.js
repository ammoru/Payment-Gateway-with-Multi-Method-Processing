import { useState, useCallback } from 'react';
import { API_BASE_URL } from '../config/api';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const call = useCallback(async (endpoint, options = {}) => {
    setLoading(true);
    setError(null);

    try {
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
        const errorData = await response.json();
        setError(errorData);
        throw errorData;
      }

      const data = await response.json();
      return data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { call, loading, error };
};

export default useApi;
