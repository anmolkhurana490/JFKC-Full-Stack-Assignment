import { loginAPI, registerAPI, profileAPI } from "../authRepository";

class AuthViewModel {
    async register(userData) {
        try {
            const response = await registerAPI(userData);
            return { success: true, message: response.message };
        }
        catch (error) {
            console.error("Registration error:", error);
            return { success: false, message: error.data?.message || error.message };
        }
    }

    async login({ email, password }) {
        try {
            const response = await loginAPI(email, password);

            const token = response.token;
            localStorage.setItem('authToken', token);

            return { success: true, message: response.message };
        }
        catch (error) {
            console.error("Login error:", error);
            return { success: false, message: error.data?.message || error.message };
        }
    }

    async fetchProfile() {
        try {
            const response = await profileAPI();
            return { success: true, profile: response.user };
        }
        catch (error) {
            console.error("Error fetching profile:", error);
            return { success: false, message: error.data?.message || error.message };
        }
    }
}

export default new AuthViewModel();