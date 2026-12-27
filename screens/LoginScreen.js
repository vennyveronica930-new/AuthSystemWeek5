
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator
} from 'react-native';

import {
  validateEmail,
  validateLoginPassword
} from '../utils/validators';

export default function LoginScreen({ onNavigateRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [focused, setFocused] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    let newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Format email tidak valid';
    }

    if (!password) {
      newErrors.password = 'Password wajib diisi';
    } else if (!validateLoginPassword(password)) {
      newErrors.password = 'Password minimal 6 karakter';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validateForm()) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      alert('Login berhasil!');
    }, 1500);
  };

  const handleEmailChange = (value) => {
    setEmail(value);

    if (!value.trim()) {
      setErrors(prev => ({ ...prev, email: 'Email wajib diisi' }));
    } else if (!validateEmail(value)) {
      setErrors(prev => ({ ...prev, email: 'Format email tidak valid' }));
    } else {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const handlePasswordChange = (value) => {
    setPassword(value);

    if (!value) {
      setErrors(prev => ({ ...prev, password: 'Password wajib diisi' }));
    } else if (!validateLoginPassword(value)) {
      setErrors(prev => ({ ...prev, password: 'Password minimal 6 karakter' }));
    } else {
      setErrors(prev => ({ ...prev, password: '' }));
    }
  };

  const isValid =
    email.trim() !== '' &&
    password !== '' &&
    validateEmail(email) &&
    validateLoginPassword(password);

  const inputStyle = (field) => [
    styles.input,
    focused === field && styles.inputFocused,
    errors[field] && styles.inputError
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.logo}>AUTH SYSTEM</Text>

          <Text style={styles.title}>Welcome Back!</Text>
          <Text style={styles.subtitle}>
            Login untuk melanjutkan aktivitasmu.
          </Text>

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={inputStyle('email')}
            placeholder="Masukkan email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={handleEmailChange}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused('')}
          />

          {errors.email ? (
            <Text style={styles.error}>{errors.email}</Text>
          ) : null}

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={inputStyle('password')}
            placeholder="Masukkan password"
            secureTextEntry
            value={password}
            onChangeText={handlePasswordChange}
            onFocus={() => setFocused('password')}
            onBlur={() => setFocused('')}
          />

          {errors.password ? (
            <Text style={styles.error}>{errors.password}</Text>
          ) : null}

          <TouchableOpacity
            style={[styles.button, !isValid && styles.disabled]}
            onPress={handleLogin}
            disabled={!isValid || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Login</Text>
            )}
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have account?
            </Text>

            <TouchableOpacity onPress={onNavigateRegister}>
              <Text style={styles.link}> Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7f6'
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24
  },
  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 18,
    elevation: 4
  },
  logo: {
    color: '#00b894',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 25
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center'
  },
  subtitle: {
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30
  },
  label: {
    fontWeight: '600',
    marginBottom: 8,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 5
  },
  inputFocused: {
    borderColor: '#00b894',
    borderWidth: 1.5
  },
  inputError: {
    borderColor: '#f44336'
  },
  error: {
    color: '#f44336',
    fontSize: 12,
    marginBottom: 12
  },
  button: {
    backgroundColor: '#00b894',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20
  },
  disabled: {
    opacity: 0.45
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25
  },
  footerText: {
    color: '#777'
  },
  link: {
    color: '#00b894',
    fontWeight: 'bold'
  }
});
