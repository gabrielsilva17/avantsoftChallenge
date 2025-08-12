import api from './api';

export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/auth/login', credentials);

    localStorage.setItem('accessToken', response.data.accessToken);
    localStorage.setItem('tokenTimestamp', Date.now().toString());
    
    return response.data;
  },

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('tokenTimestamp');
  },

  isAuthenticated(): boolean {
    const token = localStorage.getItem('accessToken');
    const tokenTimestamp = localStorage.getItem('tokenTimestamp');
    
    if (!token || !tokenTimestamp) {
      return false;
    }

    const expirationTime = parseInt(tokenTimestamp) + (30 * 60 * 1000);
    const now = Date.now();
    
    if (now > expirationTime) {
      this.logout();
      return false;
    }
    
    return true;
  },

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  },
};