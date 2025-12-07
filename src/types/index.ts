// src/types/index.ts

export type Usuario = {
  id: number;
  nome: string;
  email: string;
  // Adicionar outros campos relevantes se necessário (ex: foto, telefone)
};

export type Lembrete = {
  id: number;
  titulo: string;
  descricao: string;
  dataHora: string; // ISO string
  categoria: string; // Ex: 'vacina', 'medicamento'
  concluido: boolean;
  // Adicionar outros campos relevantes se necessário
};

export type AuthContextType = {
  user: Usuario | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (usuario: Omit<Usuario, 'id'> & { password: string }) => Promise<void>;
  signOut: () => Promise<void>;
};

export type RemindersContextType = {
  reminders: Lembrete[];
  isLoading: boolean;
  fetchReminders: () => Promise<void>;
  createReminder: (lembrete: Omit<Lembrete, 'id' | 'concluido'>) => Promise<void>;
  updateReminder: (id: number, lembrete: Partial<Lembrete>) => Promise<void>;
  deleteReminder: (id: number) => Promise<void>;
};
