import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import PrimaryButton from '../components/PrimaryButton';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('dizon_mark14@gmail.com');
  const [password, setPassword] = useState('123456');

  return (
    <View style={styles.container}>
      <AppHeader />
      <Text style={styles.pageTitle}>LOGIN</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" />
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
      />
      <Pressable>
        <Text style={styles.link}>Forgot Password?</Text>
      </Pressable>
      <View style={styles.buttonWrap}>
        <PrimaryButton title="Login" onPress={() => navigation.replace('Home')} />
      </View>
      <Pressable onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>Don't have an account? Register now</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 22,
    paddingTop: 80,
    gap: 16
  },
  pageTitle: {
    color: '#fff',
    fontSize: 42,
    textAlign: 'center',
    fontWeight: '800',
    marginVertical: 12
  },
  input: {
    backgroundColor: '#e5e7eb',
    borderRadius: 12,
    fontSize: 28,
    paddingHorizontal: 20,
    paddingVertical: 16,
    color: '#111827'
  },
  link: {
    color: '#d1d5db',
    textAlign: 'right',
    fontSize: 22
  },
  buttonWrap: {
    marginTop: 16
  }
});
