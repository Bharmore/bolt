import axios from 'axios';
import { useAuth } from '@clerk/clerk-expo';
import { CONFIG, API_ENDPOINTS } from '../config';

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: CONFIG.API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    this.setupInterceptors();
  }

  setupInterceptors() {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      async (config) => {
        try {
          const token = await this.getAuthToken();
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        } catch (error) {
          console.error('Error getting auth token:', error);
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        this.handleApiError(error);
        return Promise.reject(error);
      }
    );
  }

  async getAuthToken() {
    // This will be set from the component using useAuth
    return this.authToken;
  }

  setAuthToken(token) {
    this.authToken = token;
  }

  handleApiError(error) {
    if (error.response) {
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('Network Error:', error.request);
    } else {
      console.error('Error:', error.message);
    }
  }

  // Dashboard
  async getDashboardStats() {
    const response = await this.client.get(API_ENDPOINTS.DASHBOARD_STATS);
    return response.data;
  }

  // Matches
  async getMatches(params = {}) {
    const response = await this.client.get(API_ENDPOINTS.MATCHES, { params });
    return response.data;
  }

  async getMatchById(id) {
    const response = await this.client.get(`${API_ENDPOINTS.MATCHES}/${id}`);
    return response.data;
  }

  async updateMatch(id, data) {
    const response = await this.client.put(`${API_ENDPOINTS.MATCHES}/${id}`, data);
    return response.data;
  }

  // Events
  async createEvent(data) {
    const response = await this.client.post(API_ENDPOINTS.EVENTS, data);
    return response.data;
  }

  async getEvents(matchId) {
    const response = await this.client.get(API_ENDPOINTS.EVENTS, {
      params: { matchId }
    });
    return response.data;
  }

  // Teams
  async getTeams() {
    const response = await this.client.get(API_ENDPOINTS.TEAMS);
    return response.data;
  }

  // Players
  async getPlayers(teamId = null) {
    const params = teamId ? { teamId } : {};
    const response = await this.client.get(API_ENDPOINTS.PLAYERS, { params });
    return response.data;
  }

  // Competitions
  async getCompetitions() {
    const response = await this.client.get(API_ENDPOINTS.COMPETITIONS);
    return response.data;
  }
}

export const apiService = new ApiService();

// Custom hook to use API with auth
export const useApiWithAuth = () => {
  const { getToken } = useAuth();
  
  React.useEffect(() => {
    const updateToken = async () => {
      try {
        const token = await getToken();
        apiService.setAuthToken(token);
      } catch (error) {
        console.error('Failed to get token:', error);
      }
    };
    
    updateToken();
  }, [getToken]);

  return apiService;
};