// src/screens/EditReminderScreen.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { GlobalStyles, COLORS } from '../utils/styles';
import Input from '../components/Input';
import Button from '../components/Button';
import { useReminders } from '../contexts/RemindersContext';
import { StackScreenProps } from '@react-navigation/stack';
import { AppStackParamList } from '../navigation/AppStack';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';

type EditReminderScreenProps = StackScreenProps<AppStackParamList, 'EditReminder'>;

const CATEGORIES = ['vacina', 'medicamento', 'consulta', 'higiene', 'passeio', 'alimentacao', 'outros'];

const EditReminderScreen: React.FC<EditReminderScreenProps> = ({ route, navigation }) => {
  const { reminder } = route.params;
  const [titulo, setTitulo] = useState(reminder.titulo);
  const [descricao, setDescricao] = useState(reminder.descricao);
  const [categoria, setCategoria] = useState(reminder.categoria);
  const [dataHora, setDataHora] = useState(new Date(reminder.dataHora));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const { updateReminder, isLoading } = useReminders();

  const handleUpdate = async () => {
    if (!titulo || !descricao) {
      Alert.alert('Erro', 'Preencha o título e a descrição.');
      return;
    }

    try {
      await updateReminder(reminder.id, {
        titulo,
        descricao,
        categoria,
        dataHora: dataHora.toISOString(),
      });
      Alert.alert('Sucesso', 'Lembrete atualizado com sucesso!');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Falha ao atualizar lembrete.');
    }
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDataHora(selectedDate);
    }
  };

  return (
    <ScrollView style={GlobalStyles.container}>
      <Text style={GlobalStyles.title}>Editar Lembrete</Text>

      <Input
        placeholder="Título do Lembrete"
        value={titulo}
        onChangeText={setTitulo}
      />
      <Input
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
        multiline
        numberOfLines={4}
        style={styles.textArea}
      />

      <Text style={styles.label}>Categoria:</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={categoria}
          onValueChange={(itemValue) => setCategoria(itemValue)}
          style={styles.picker}
        >
          {CATEGORIES.map((cat) => (
            <Picker.Item key={cat} label={cat.charAt(0).toUpperCase() + cat.slice(1)} value={cat} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Data e Hora:</Text>
      <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateButton}>
        <Text style={styles.dateButtonText}>{format(dataHora, 'dd/MM/yyyy HH:mm')}</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={dataHora}
          mode="datetime"
          display="default"
          onChange={onChangeDate}
        />
      )}

      <Button title="Salvar Alterações" onPress={handleUpdate} loading={isLoading} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  label: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 5,
    marginTop: 10,
  },
  pickerContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
    width: '100%',
  },
  dateButton: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
  },
  dateButtonText: {
    fontSize: 16,
    color: COLORS.text,
  },
});

export default EditReminderScreen;
