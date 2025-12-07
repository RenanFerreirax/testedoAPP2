// App.tsx

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/contexts/AuthContext';
import { RemindersProvider } from './src/contexts/RemindersContext';
import Routes from './src/navigation/Routes';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RemindersProvider>
          <Routes />
          <StatusBar style="auto" />
        </RemindersProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
