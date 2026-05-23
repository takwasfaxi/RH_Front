export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'rh' | 'employe';
}

export interface AuthResponse {
  user: User;
  token: string;
}