export interface SignInData {
  email: string;
  password: string;
}

export interface SignInResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
  };
}
