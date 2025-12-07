// src/components/ReminderCard.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Lembrete } from '../types';
import { format } from 'date-fns';
import { COLORS } from '../utils/styles';
import { MaterialIcons } from '@expo/vector-icons';

type Props = {
  item: Lembrete;
  onEdit: (id: number) => void;
  onRemove: (id: number) => void;
  onToggleConcluido: (id: number, concluido: boolean) => void;
};

// Função para mapear categoria para cor, baseada na análise do frontend de referência
function colorByCategory(cat: string) {
  switch (cat.toLowerCase()) {
    case 'vacina': return '#1069F6';
    case 'medicamento': return '#2BB673';
    case 'consulta': return '#F5B041';
    case 'higiene': return '#FF9B50';
    case 'passeio': return '#A13DFF';
    case 'alimentacao': return '#FFA726';
    default: return '#C4C4C4';
  }
}

export default function ReminderCard({ item, onEdit, onRemove, onToggleConcluido }: Props) {
  const date = new Date(item.dataHora);
  const formattedDate = format(date, 'dd/MM/yyyy HH:mm');

  return (
    <View style={[styles.card, item.concluido && styles.done]}>
      <View style={[styles.leftBar, { backgroundColor: colorByCategory(item.categoria) }]} />
      <View style={styles.body}>
        <Text style={styles.title}>{item.titulo}</Text>
        <Text style={styles.date}>{formattedDate}</Text>
        <Text style={styles.category}>Categoria: {item.categoria}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onToggleConcluido(item.id, !item.concluido)} style={styles.actionBtn}>
          <MaterialIcons name={item.concluido ? "undo" : "check-circle-outline"} size={24} color={item.concluido ? COLORS.textSecondary : COLORS.secondary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onEdit(item.id)} style={styles.actionBtn}>
          <MaterialIcons name="edit" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onRemove(item.id)} style={styles.actionBtn}>
          <MaterialIcons name="delete" size={24} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    alignItems: 'center',
    overflow: 'hidden',
  },
  leftBar: {
    width: 6,
    height: '100%',
  },
  body: {
    flex: 1,
    padding: 12,
  },
  title: {
    fontWeight: '700',
    fontSize: 16,
    color: COLORS.text,
  },
  date: {
    color: COLORS.textSecondary,
    marginTop: 4,
    fontSize: 12,
  },
  category: {
    color: COLORS.textSecondary,
    marginTop: 2,
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtn: {
    padding: 6,
    marginLeft: 5,
  },
  done: {
    opacity: 0.6,
  },
});
