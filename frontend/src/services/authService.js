import api from "./api";

const authService = {
  async register(data) {
    const response = await api.post("/auth/register", data);
    if (response.data.token) {
      localStorage.setItem("cultivai_token", response.data.token);
    }
    return response.data;
  },

  async login(data) {
    const response = await api.post("/auth/login", data);
    if (response.data.token) {
      localStorage.setItem("cultivai_token", response.data.token);
    }
    return response.data;
  },

  async getProfile() {
    const response = await api.get("/auth/profile");
    return response.data.user;
  },

  async updateProfile(data) {
    const response = await api.put("/auth/profile", data);
    return response.data.user;
  },

  logout() {
    localStorage.removeItem("cultivai_token");
  }
};

export default authService;