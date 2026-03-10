const API_BASE_URL = 'http://localhost:5000/api';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export interface College {
  id: string;
  name: string;
  distance: string;
  language: string;
  courses: string[];
  cutoff: string;
  rating: number;
  fees: string;
  establishedYear: number;
  facilities: {
    hostel: boolean;
    lab: boolean;
    library: boolean;
    wifi: boolean;
  };
}

export interface Scholarship {
  id: string;
  title: string;
  description: string;
  amount: string;
  deadline: string;
  eligibility: string[];
  category: string;
  provider: string;
  applicants: number;
  status: 'open' | 'closing-soon' | 'closed';
}

export interface User {
  id: string;
  name: string;
  email: string;
  grade?: string;
  avatar?: string;
}

export interface LoginResponse {
  success: boolean;
  user: User;
  token: string;
  error?: string;
}

export interface AptitudeScores {
  numerical: number;
  logical: number;
  spatial: number;
  verbal: number;
  problemSolving: number;
}

export interface AptitudeResponse {
  success: boolean;
  predicted_stream: string;
  stream_confidences: {
    science: number;
    commerce: number;
    arts: number;
  };
  recommendations: {
    science: {
      match: number;
      description: string;
      careers: string[];
      strengths: string[];
    };
    commerce: {
      match: number;
      description: string;
      careers: string[];
      strengths: string[];
    };
    arts: {
      match: number;
      description: string;
      careers: string[];
      strengths: string[];
    };
  };
  error?: string;
}

export const apiService = {
  // Authentication
  login: async (email: string, password: string): Promise<LoginResponse> => {
    const response = await apiClient.post('/login', { email, password });
    return response.data;
  },

  signup: async (userData: any): Promise<LoginResponse> => {
    const response = await apiClient.post('/signup', userData);
    return response.data;
  },

  // Colleges
  getColleges: async (filters?: { stream?: string; language?: string }): Promise<{success: boolean; colleges: College[]; total: number}> => {
    const response = await apiClient.get('/colleges', { params: filters });
    return response.data;
  },

  // Scholarships
  getScholarships: async (): Promise<{success: boolean; scholarships: Scholarship[]}> => {
    const response = await apiClient.get('/scholarships');
    return response.data;
  },

  // Analyze aptitude test results
  analyzeAptitude: async (scores: AptitudeScores): Promise<AptitudeResponse> => {
    const response = await apiClient.post('/analyze-aptitude', { scores });
    return response.data;
  },

  // Health check
  healthCheck: async (): Promise<{success: boolean; message: string; status: string}> => {
    const response = await apiClient.get('/health');
    return response.data;
  },
};