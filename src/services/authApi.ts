const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// Cookie utility functions
const setCookie = (name: string, value: string, days: number = 7): void => {
  const expires = new Date();
  expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict;${location.protocol === 'https:' ? 'Secure' : ''}`;
};

const getCookie = (name: string): string | null => {
  const nameEQ = name + "=";
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
};

const deleteCookie = (name: string): void => {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/;SameSite=Strict`;
};

interface SignUpRequest {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface AuthResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
  token: string;
}

interface UserResponse {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

class ApiError extends Error {
  constructor(public status: number, public message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Network error' }));
    throw new ApiError(response.status, error.message || 'Something went wrong');
  }
  return response.json();
};

const getAuthToken = (): string | null => {
  return getCookie('gate-portal-token');
};

const setAuthToken = (token: string): void => {
  setCookie('gate-portal-token', token, 1); // 1 day expiration
};

const removeAuthToken = (): void => {
  deleteCookie('gate-portal-token');
};

export const authApi = {
  async signup(data: SignUpRequest): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/users/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    const result = await handleResponse(response);
    
    if (result.token) {
      setAuthToken(result.token);
    }
    
    return result;
  },

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    const result = await handleResponse(response);
    
    if (result.token) {
      setAuthToken(result.token);
    }
    
    return result;
  },

  async getCurrentUser(): Promise<UserResponse> {
    const token = getAuthToken();
    
    if (!token) {
      throw new ApiError(401, 'No authentication token');
    }

    const response = await fetch(`${API_BASE_URL}/users/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    return handleResponse(response);
  },

  logout(): void {
    removeAuthToken();
  },

  getToken(): string | null {
    return getAuthToken();
  }
};

export { ApiError };