// src/navigation/AppStack.tsx

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialIcons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import CreateReminderScreen from '../screens/CreateReminderScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditReminderScreen from '../screens/EditReminderScreen';
import { Lembrete } from '../types';
import { COLORS } from '../utils/styles';

// Tipagem para a Stack de Lembretes (Home, Criar, Editar)
export type ReminderStackParamList = {
  Home: undefined;
  CreateReminder: undefined;
  EditReminder: { reminder: Lembrete };
};

const ReminderStack = createStackNavigator<ReminderStackParamList>();

const ReminderStackScreen: React.FC = () => (
  <ReminderStack.Navigator screenOptions={{ headerShown: false }}>
    <ReminderStack.Screen name="Home" component={HomeScreen} />
    <ReminderStack.Screen name="CreateReminder" component={CreateReminderScreen} options={{ headerShown: true, title: 'Novo Lembrete' }} />
    <ReminderStack.Screen name="EditReminder" component={EditReminderScreen} options={{ headerShown: true, title: 'Editar Lembrete' }} />
  </ReminderStack.Navigator>
);

// Tipagem para o Bottom Tab Navigator
export type AppStackParamList = {
  HomeStack: undefined;
  Create: undefined;
  Profile: undefined;
  // Telas acessíveis via navegação de stack, mas que precisam ser tipadas globalmente
  EditReminder: { reminder: Lembrete };
};

const Tab = createBottomTabNavigator<AppStackParamList>();

const AppStack: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 0,
          elevation: 5,
          height: 60,
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        }
      }}
    >
      <Tab.Screen
        name="HomeStack"
        component={ReminderStackScreen}
        options={{
          title: 'Início',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Create"
        component={CreateReminderScreen}
        options={{
          title: 'Criar',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="add-circle-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default AppStack;
