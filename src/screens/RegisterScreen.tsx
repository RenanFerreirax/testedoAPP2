// src/screens/RegisterScreen.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { GlobalStyles, COLORS } from '../utils/styles';
import Input from '../components/Input';
import Button from '../components/Button';
import { StackScreenProps } from '@react-navigation/stack';
import { AuthStackParamList } from '../navigation/AuthStack';

type RegisterScreenProps = StackScreenProps<AuthStackParamList, 'Register'>;

const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { signUp, isLoading } = useAuth();

  const handleRegister = async () => {
    if (!nome || !email || !password || !confirmPassword) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }
    try {
      await signUp({ nome, email, password });
      Alert.alert('Sucesso', 'Cadastro realizado com sucesso! Você está logado.');
    } catch (error: any) {
      Alert.alert('Erro de Cadastro', error.message || 'Ocorreu um erro ao tentar se cadastrar.');
    }
  };

  return (
    <View style={GlobalStyles.container}>
      <Text style={styles.logo}>Cadastre-se</Text>
      <Text style={styles.subtitle}>Crie sua conta LembraPet</Text>

      <Input
        placeholder="Nome Completo"
        autoCapitalize="words"
        value={nome}
        onChangeText={setNome}
      />
      <Input
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <Input
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Input
        placeholder="Confirmar Senha"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <Button title="Cadastrar" onPress={handleRegister} loading={isLoading} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={GlobalStyles.link}>Já tem conta? Faça login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 30,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 30,
  },
});

export default RegisterScreen;
