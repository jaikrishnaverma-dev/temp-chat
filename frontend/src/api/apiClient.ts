import axios from 'axios';

import config from '../config';

// Create an axios instance
const apiClient = axios.create({
  baseURL: `${config.getApiUrl()}/api/index.php`,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor to add headers and log
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const authToken = localStorage.getItem('auth_token');
    if (authToken && config.headers) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle responses and log
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {


    // Handle specific error cases
    if (error.response?.status === 401) {
      // Clear auth data
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_id');
      localStorage.removeItem('room_id');
      localStorage.removeItem('mask_name');
      // Don't redirect here - let the calling component handle navigation
    }

    return Promise.reject(error);
  }
);

export default apiClient;