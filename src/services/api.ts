import axios from "axios";
import { API_IP } from "@env";
import * as SecureStore from "expo-secure-store";

// O IP é carregado do .env via react-native-dotenv
const baseURL = `http://${API_IP}:8080/api`;

export const api = axios.create({
  baseURL,
});

// Interceptor para adicionar o token JWT em todas as requisições
api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync("userToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
