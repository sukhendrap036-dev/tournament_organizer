import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const registerTeam = async (teamData) => {
  try {
    const response = await api.post('/register', teamData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getSchedule = async () => {
  try {
    const response = await api.get('/schedule');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getLeaderboard = async (matchType) => {
  try {
    const response = await api.get(`/leaderboard/${matchType}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getLeaderboardByMatch = async (matchId) => {
  try {
    const response = await api.get(`/leaderboard/match/${matchId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateLeaderboard = async (leaderboardData) => {
  try {
    const response = await api.post('/leaderboard/update', leaderboardData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Auth API
export const signup = async (userData) => {
  try {
    const response = await api.post('/auth/signup', userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('admin', JSON.stringify(response.data.admin));
    }
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const signin = async (credentials) => {
  try {
    const response = await api.post('/auth/signin', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('admin', JSON.stringify(response.data.admin));
    }
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const verifyToken = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    const response = await api.get('/auth/verify', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    return null;
  }
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('admin');
};

// Match Registration API
export const registerForMatch = async (matchId, teamData) => {
  try {
    const response = await api.post(`/match-registration/${matchId}`, teamData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Admin API (requires authentication)
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getAdminDashboard = async () => {
  try {
    const response = await api.get('/admin/dashboard', {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAllRegistrations = async () => {
  try {
    const response = await api.get('/admin/registrations', {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateRegistrationStatus = async (registrationId, status) => {
  try {
    const response = await api.patch(`/admin/registrations/${registrationId}`, { status }, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const createMatch = async (matchData) => {
  try {
    const response = await api.post('/admin/matches', matchData, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateMatch = async (matchId, updateData) => {
  try {
    const response = await api.patch(`/admin/matches/${matchId}`, updateData, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const deleteMatch = async (matchId) => {
  try {
    const response = await api.delete(`/admin/matches/${matchId}`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateLeaderboardAdmin = async (leaderboardData) => {
  try {
    const response = await api.post('/admin/leaderboard/update', leaderboardData, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default api;


