
import React, { useState } from 'react';
import { View } from 'react-native';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');

  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 'login' ? (
        <LoginScreen
          onNavigateRegister={() => setCurrentScreen('register')}
        />
      ) : (
        <RegisterScreen
          onNavigateLogin={() => setCurrentScreen('login')}
        />
      )}
    </View>
  );
}
