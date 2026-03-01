import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import PrimaryButton from '../components/PrimaryButton';

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState('Dizon_Mark');
  const [email, setEmail] = useState('dizon_mark14@gmail.com');
  const [phone, setPhone] = useState('+63 9556533874');
  const [password, setPassword] = useState('12345678');

  return (
    <View style={styles.container}>
      <AppHeader />
      <Text style={styles.pageTitle}>CREATE AN ACCOUNT</Text>
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Full name" />
      <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" />
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Phone" />
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
      />
      <View style={styles.buttonWrap}>
        <PrimaryButton title="Agree and Register" onPress={() => navigation.replace('Home')} />
      </View>
      <Text style={styles.bottomText}>Already have an account? Login</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 22,
    paddingTop: 78,
    gap: 14
  },
  pageTitle: {
    color: '#fff',
    fontSize: 42,
    textAlign: 'center',
    fontWeight: '800',
    marginVertical: 16
  },
  input: {
    backgroundColor: '#e5e7eb',
    borderRadius: 12,
    fontSize: 28,
    paddingHorizontal: 20,
    paddingVertical: 16,
    color: '#111827'
  },
  buttonWrap: {
    marginTop: 20
  },
  bottomText: {
    color: '#d1d5db',
    textAlign: 'center',
    fontSize: 22,
    marginTop: 8
  }
});
