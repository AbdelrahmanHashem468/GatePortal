export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, firstName: string, lastName: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface SignUpFormData {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface SignInFormData {
  email: string;
  password: string;
}

export interface ValidationError {
  field: string;
  message: string;
}