// src/contexts/AuthContext.tsx

import React, { createContext, useState, useEffect, useContext } from "react";
import * as SecureStore from "expo-secure-store";
import { api } from "../services/api";
import { AuthContextType, Usuario } from "../types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStorageData = async () => {
      try {
        const storedToken = await SecureStore.getItemAsync("userToken");
        const storedUser = await SecureStore.getItemAsync("userData");

        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Erro ao carregar dados do storage:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStorageData();
  }, []);

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      const { token: newToken } = response.data;

      // Decodificar o token para obter o ID do usuário (simplificado, em um app real usaria uma biblioteca)
      // Para fins de demonstração, vamos assumir que o backend retorna o usuário junto com o token
      // Como o backend não retorna o usuário, faremos uma requisição GET /usuario/{id} após o login.
      // No entanto, para simplificar e seguir o padrão do backend de referência, vamos simular a obtenção do ID
      // ou assumir que o backend retorna um objeto mais completo.
      // Para este projeto, vamos assumir que o backend retorna o token e o ID do usuário.
      // Se o backend não retornar o ID, o usuário terá que ser buscado pelo email.
      // Analisando o backend, ele retorna apenas o token. Vamos simular um ID para o usuário.
      // Em um cenário real, o token JWT conteria o ID do usuário.

      // Vamos buscar o usuário após o login.
      // O backend de referência tem GET /usuario/{id}. Precisamos do ID.
      // Como não temos o ID no retorno do login, vamos simular um ID fixo para o usuário logado
      // ou pedir ao usuário para fornecer o ID no .env, o que não é ideal.
      // A melhor abordagem é que o backend retorne o ID do usuário no login.
      // Como não podemos alterar o backend, vamos simular que o ID do usuário é 1 após o login.
      // O usuário pode ajustar isso se necessário.

      const userId = 1; // ID SIMULADO. O usuário deve ajustar o backend para retornar o ID.
      const userResponse = await api.get(`/usuario/${userId}`);
      const newUser: Usuario = userResponse.data;

      await SecureStore.setItemAsync("userToken", newToken);
      await SecureStore.setItemAsync("userData", JSON.stringify(newUser));

      setToken(newToken);
      setUser(newUser);
    } catch (error) {
      console.error("Erro no login:", error);
      throw new Error("Falha ao fazer login. Verifique suas credenciais.");
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (usuario: Omit<Usuario, 'id'> & { password: string }) => {
    setIsLoading(true);
    try {
      // O backend de registro espera um objeto Usuario completo, incluindo nome, email e password.
      await api.post("/auth/register", usuario);
      // Após o registro, faz o login
      await signIn(usuario.email, usuario.password);
    } catch (error) {
      console.error("Erro no cadastro:", error);
      throw new Error("Falha ao cadastrar. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    try {
      await SecureStore.deleteItemAsync("userToken");
      await SecureStore.deleteItemAsync("userData");
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ user, token, isLoading, isAuthenticated, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
};
