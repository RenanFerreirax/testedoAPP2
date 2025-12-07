// src/screens/ProfileScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { GlobalStyles, COLORS } from '../utils/styles';
import Button from '../components/Button';
import { MaterialIcons } from '@expo/vector-icons';

const ProfileScreen: React.FC = () => {
  const { user, signOut, isLoading } = useAuth();

  const handleSignOut = () => {
    Alert.alert(
      "Sair",
      "Tem certeza que deseja sair da sua conta?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Sair", onPress: signOut, style: "destructive" },
      ]
    );
  };

  return (
    <View style={GlobalStyles.container}>
      <Text style={GlobalStyles.title}>Meu Perfil</Text>

      <View style={styles.profileInfo}>
        <MaterialIcons name="person" size={60} color={COLORS.primary} style={styles.icon} />
        <Text style={styles.label}>Nome:</Text>
        <Text style={styles.value}>{user?.nome}</Text>

        <Text style={styles.label}>E-mail:</Text>
        <Text style={styles.value}>{user?.email}</Text>
      </View>

      <Button title="Sair da Conta" onPress={handleSignOut} loading={isLoading} style={styles.logoutButton} />
    </View>
  );
};

const styles = StyleSheet.create({
  profileInfo: {
    ...GlobalStyles.card,
    padding: 20,
    marginBottom: 30,
  },
  icon: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    color: COLORS.text,
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 5,
  },
  logoutButton: {
    backgroundColor: COLORS.danger,
  }
});

export default ProfileScreen;
