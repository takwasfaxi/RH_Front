export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  role: string;
  password: string;
  password_confirmation: string;
}

export interface Verify2FAData {
  email: string;
  code: string;
}