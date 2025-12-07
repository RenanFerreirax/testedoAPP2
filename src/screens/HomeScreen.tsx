// src/screens/HomeScreen.tsx

import React, { useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, Alert, RefreshControl } from 'react-native';
import { useReminders } from '../contexts/RemindersContext';
import { GlobalStyles, COLORS } from '../utils/styles';
import ReminderCard from '../components/ReminderCard';
import { useAuth } from '../contexts/AuthContext';
import { StackScreenProps } from '@react-navigation/stack';
import { AppStackParamList } from '../navigation/AppStack';

type HomeScreenProps = StackScreenProps<AppStackParamList, 'Home'>;

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { reminders, fetchReminders, updateReminder, deleteReminder, isLoading } = useReminders();
  const { user } = useAuth();

  useEffect(() => {
    fetchReminders();
  }, [fetchReminders]);

  const handleEdit = (id: number) => {
    const reminderToEdit = reminders.find(r => r.id === id);
    if (reminderToEdit) {
      navigation.navigate('EditReminder', { reminder: reminderToEdit });
    }
  };

  const handleRemove = (id: number) => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir este lembrete?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", onPress: () => deleteReminder(id), style: "destructive" },
      ]
    );
  };

  const handleToggleConcluido = async (id: number, concluido: boolean) => {
    try {
      await updateReminder(id, { concluido });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o status do lembrete.');
    }
  };

  const onRefresh = useCallback(() => {
    fetchReminders();
  }, [fetchReminders]);

  return (
    <View style={GlobalStyles.container}>
      <Text style={styles.welcomeText}>Olá, {user?.nome || 'Usuário'}!</Text>
      <Text style={GlobalStyles.title}>Seus Lembretes</Text>

      <FlatList
        data={reminders}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ReminderCard
            item={item}
            onEdit={handleEdit}
            onRemove={handleRemove}
            onToggleConcluido={handleToggleConcluido}
          />
        )}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>Nenhum lembrete encontrado. Crie um novo!</Text>
        )}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={onRefresh} colors={[COLORS.primary]} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  welcomeText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginBottom: 5,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});

export default HomeScreen;
