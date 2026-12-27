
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
  validateName,
  validateRegisterPassword,
  validateConfirmPassword
} from '../utils/validators';

export default function RegisterScreen({ onNavigateLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [focused, setFocused] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (field, value) => {
    const values = {
      name: field === 'name' ? value : name,
      email: field === 'email' ? value : email,
      password: field === 'password' ? value : password,
      confirmPassword: field === 'confirmPassword' ? value : confirmPassword
    };

    if (field === 'name') setName(value);
    if (field === 'email') setEmail(value);
    if (field === 'password') setPassword(value);
    if (field === 'confirmPassword') setConfirmPassword(value);

    let newErrors = { ...errors };

    if (!values.name.trim()) {
      newErrors.name = 'Nama wajib diisi';
    } else if (!validateName(values.name)) {
      newErrors.name = 'Nama minimal 3 karakter dan tanpa simbol';
    } else {
      newErrors.name = '';
    }

    if (!values.email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!validateEmail(values.email)) {
      newErrors.email = 'Format email tidak valid';
    } else {
      newErrors.email = '';
    }

    if (!values.password) {
      newErrors.password = 'Password wajib diisi';
    } else if (!validateRegisterPassword(values.password)) {
      newErrors.password =
        'Minimal 8 karakter, 1 huruf besar dan 1 angka';
    } else {
      newErrors.password = '';
    }

    if (!values.confirmPassword) {
      newErrors.confirmPassword = 'Konfirmasi password wajib diisi';
    } else if (!validateConfirmPassword(
      values.password,
      values.confirmPassword
    )) {
      newErrors.confirmPassword = 'Password tidak cocok';
    } else {
      newErrors.confirmPassword = '';
    }

    setErrors(newErrors);
  };

  const validateForm = () => {
    let newErrors = {};

    if (!validateName(name)) {
      newErrors.name = 'Nama minimal 3 karakter dan tanpa simbol';
    }

    if (!validateEmail(email)) {
      newErrors.email = 'Masukkan email yang valid';
    }

    if (!validateRegisterPassword(password)) {
      newErrors.password =
        'Minimal 8 karakter, 1 huruf besar dan 1 angka';
    }

    if (!validateConfirmPassword(password, confirmPassword)) {
      newErrors.confirmPassword = 'Password tidak cocok';
    }

    if (!agree) {
      newErrors.agree = 'Kamu harus menyetujui syarat dan ketentuan';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (!validateForm()) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      alert('Registrasi berhasil!');
    }, 1500);
  };

  const isValid =
    validateName(name) &&
    validateEmail(email) &&
    validateRegisterPassword(password) &&
    validateConfirmPassword(password, confirmPassword) &&
    agree;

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

          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Buat akun baru untuk memulai.
          </Text>

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={inputStyle('name')}
            placeholder="Masukkan nama lengkap"
            value={name}
            onChangeText={(v) => updateField('name', v)}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused('')}
          />
          {errors.name ? (
            <Text style={styles.error}>{errors.name}</Text>
          ) : null}

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={inputStyle('email')}
            placeholder="Masukkan email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(v) => updateField('email', v)}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused('')}
          />
          {errors.email ? (
            <Text style={styles.error}>{errors.email}</Text>
          ) : null}

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={inputStyle('password')}
            placeholder="Minimal 8 karakter"
            secureTextEntry
            value={password}
            onChangeText={(v) => updateField('password', v)}
            onFocus={() => setFocused('password')}
            onBlur={() => setFocused('')}
          />
          {errors.password ? (
            <Text style={styles.error}>{errors.password}</Text>
          ) : null}

          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            style={inputStyle('confirmPassword')}
            placeholder="Ulangi password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={(v) => updateField('confirmPassword', v)}
            onFocus={() => setFocused('confirmPassword')}
            onBlur={() => setFocused('')}
          />
          {errors.confirmPassword ? (
            <Text style={styles.error}>{errors.confirmPassword}</Text>
          ) : null}

          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => {
              setAgree(!agree);
              setErrors(prev => ({ ...prev, agree: '' }));
            }}
          >
            <View style={[styles.checkbox, agree && styles.checked]}>
              {agree && <Text style={styles.checkMark}>✓</Text>}
            </View>

            <Text style={styles.checkboxText}>
              I agree with Terms & Conditions
            </Text>
          </TouchableOpacity>

          {errors.agree ? (
            <Text style={styles.error}>{errors.agree}</Text>
          ) : null}

          <TouchableOpacity
            style={[styles.button, !isValid && styles.disabled]}
            onPress={handleRegister}
            disabled={!isValid || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Register</Text>
            )}
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Already have account?
            </Text>

            <TouchableOpacity onPress={onNavigateLogin}>
              <Text style={styles.link}> Login</Text>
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
    padding: 20
  },
  card: {
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 18,
    elevation: 4
  },
  logo: {
    color: '#00b894',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 18
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center'
  },
  subtitle: {
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 22
  },
  label: {
    fontWeight: '600',
    marginBottom: 7,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    padding: 13,
    fontSize: 14,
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
    fontSize: 11,
    marginBottom: 10
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 4,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  checked: {
    backgroundColor: '#00b894',
    borderColor: '#00b894'
  },
  checkMark: {
    color: '#fff',
    fontWeight: 'bold'
  },
  checkboxText: {
    color: '#555',
    fontSize: 12
  },
  button: {
    backgroundColor: '#00b894',
    padding: 15,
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
    marginTop: 22
  },
  footerText: {
    color: '#777',
    fontSize: 13
  },
  link: {
    color: '#00b894',
    fontWeight: 'bold',
    fontSize: 13
  }
});
