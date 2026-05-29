import api from "./api";

class AuthServices {
  async login(data) {
    const res = await api.post("/auth/login", data);
    return res.data;
  }
  saveToken(token) {
    localStorage.setItem("token", token);
  }
  saveUser(user) {
    localStorage.setItem("user", user);
  }
  async currentUser() {
    const res = await api.get("/auth/me");
    return res.data;
  }
}

export default new AuthServices();
