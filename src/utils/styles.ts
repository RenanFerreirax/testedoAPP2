// src/utils/styles.ts

import { StyleSheet } from 'react-native';

export const COLORS = {
  primary: '#1069F6', // Azul claro (baseado na categoria 'vacina' do frontend de ref)
  secondary: '#2BB673', // Verde (baseado na categoria 'medicamento' do frontend de ref)
  background: '#F5F5F5', // Fundo levemente cinza
  text: '#333333',
  textSecondary: '#707582',
  white: '#FFFFFF',
  danger: '#E05A5A',
  cardBackground: '#FFFFFF',
};

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 25, // Botões arredondados
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    fontSize: 16,
    color: COLORS.text,
  },
  link: {
    color: COLORS.primary,
    marginTop: 15,
    textAlign: 'center',
    fontSize: 16,
  }
});
