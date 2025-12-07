// src/screens/CreateReminderScreen.tsx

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

type CreateReminderScreenProps = StackScreenProps<AppStackParamList, 'CreateReminder'>;

const CATEGORIES = ['vacina', 'medicamento', 'consulta', 'higiene', 'passeio', 'alimentacao', 'outros'];

const CreateReminderScreen: React.FC<CreateReminderScreenProps> = ({ navigation }) => {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState(CATEGORIES[0]);
  const [dataHora, setDataHora] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const { createReminder, isLoading } = useReminders();

  const handleCreate = async () => {
    if (!titulo || !descricao) {
      Alert.alert('Erro', 'Preencha o título e a descrição.');
      return;
    }

    try {
      await createReminder({
        titulo,
        descricao,
        categoria,
        dataHora: dataHora.toISOString(),
      });
      Alert.alert('Sucesso', 'Lembrete criado com sucesso!');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Erro', error.message || 'Falha ao criar lembrete.');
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
      <Text style={GlobalStyles.title}>Criar Novo Lembrete</Text>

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

      <Button title="Salvar Lembrete" onPress={handleCreate} loading={isLoading} />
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

export default CreateReminderScreen;
