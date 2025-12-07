// src/contexts/RemindersContext.tsx

import React, { createContext, useState, useContext, useCallback } from "react";
import { api } from "../services/api";
import { RemindersContextType, Lembrete } from "../types";
import { useAuth } from "./AuthContext";

const RemindersContext = createContext<RemindersContextType | undefined>(undefined);

export const RemindersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [reminders, setReminders] = useState<Lembrete[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchReminders = useCallback(async () => {
    if (!isAuthenticated || !user) return;

    setIsLoading(true);
    try {
      // O backend de lembretes tem GET /lembretes, que deve retornar os lembretes do usuário logado
      // ou GET /lembretes/usuario/{usuarioId}. Vamos usar o GET /lembretes, assumindo que o token
      // já garante a filtragem. Se falhar, o usuário pode ajustar para /lembretes/usuario/${user.id}
      const response = await api.get("/lembretes");
      setReminders(response.data);
    } catch (error) {
      console.error("Erro ao buscar lembretes:", error);
      // Em caso de erro, limpa a lista
      setReminders([]);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, user]);

  const createReminder = async (lembrete: Omit<Lembrete, 'id' | 'concluido'>) => {
    setIsLoading(true);
    try {
      const newReminder = { ...lembrete, usuario: { id: user?.id } };
      const response = await api.post("/lembretes", newReminder);
      // Atualiza a lista localmente
      setReminders((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Erro ao criar lembrete:", error);
      throw new Error("Falha ao criar lembrete.");
    } finally {
      setIsLoading(false);
    }
  };

  const updateReminder = async (id: number, lembrete: Partial<Lembrete>) => {
    setIsLoading(true);
    try {
      const response = await api.put(`/lembretes/${id}`, lembrete);
      const updatedReminder = response.data;
      // Atualiza a lista localmente
      setReminders((prev) =>
        prev.map((r) => (r.id === id ? updatedReminder : r))
      );
    } catch (error) {
      console.error("Erro ao atualizar lembrete:", error);
      throw new Error("Falha ao atualizar lembrete.");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteReminder = async (id: number) => {
    setIsLoading(true);
    try {
      await api.delete(`/lembretes/${id}`);
      // Remove da lista localmente
      setReminders((prev) => prev.filter((r) => r.id !== id));
    } catch (error) {
      console.error("Erro ao deletar lembrete:", error);
      throw new Error("Falha ao deletar lembrete.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <RemindersContext.Provider
      value={{
        reminders,
        isLoading,
        fetchReminders,
        createReminder,
        updateReminder,
        deleteReminder,
      }}
    >
      {children}
    </RemindersContext.Provider>
  );
};

export const useReminders = () => {
  const context = useContext(RemindersContext);
  if (context === undefined) {
    throw new Error("useReminders deve ser usado dentro de um RemindersProvider");
  }
  return context;
};
