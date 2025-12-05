import axios from "axios";

// Public API client (no auth interceptor)
const publicApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginResponse {
  data: {
    token: string;
  };
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<string> {
    const response = await publicApi.post<LoginResponse>(
      "/auth/login",
      credentials
    );
    const token = response.data.data.token;
    localStorage.setItem("token", token);
    return token;
  },

  logout() {
    localStorage.removeItem("token");
  },

  getToken(): string | null {
    return localStorage.getItem("token");
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
