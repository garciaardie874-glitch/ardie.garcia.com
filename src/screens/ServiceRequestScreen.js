import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';

const vehicleOptions = ['2 Wheels', '3 Wheels', '4 Wheels'];

export default function ServiceRequestScreen({ navigation }) {
  const [vehicle, setVehicle] = useState('4 Wheels');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What type of vehicle is yours?</Text>
      <View style={styles.vehicleRow}>
        {vehicleOptions.map((option) => (
          <Pressable
            key={option}
            onPress={() => setVehicle(option)}
            style={[styles.vehicleChip, vehicle === option && styles.vehicleSelected]}
          >
            <Text style={[styles.vehicleText, vehicle === option && styles.vehicleTextSelected]}>{option}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.section}>Tell us about the issue</Text>
      <TextInput style={styles.input} placeholder="Car Model" placeholderTextColor="#6b7280" />
      <TextInput style={styles.input} placeholder="Car Plate No." placeholderTextColor="#6b7280" />
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Issue details"
        placeholderTextColor="#6b7280"
        multiline
      />
      <View style={styles.buttonWrap}>
        <PrimaryButton title="Find Nearby Shops" onPress={() => navigation.navigate('MapConnect')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 80,
    paddingHorizontal: 20,
    gap: 14
  },
  title: {
    color: '#fff',
    fontSize: 44,
    fontWeight: '700'
  },
  vehicleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  vehicleChip: {
    paddingVertical: 16,
    paddingHorizontal: 22,
    borderWidth: 1,
    borderColor: '#9ca3af',
    borderRadius: 12
  },
  vehicleSelected: {
    backgroundColor: '#f3f4f6'
  },
  vehicleText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600'
  },
  vehicleTextSelected: {
    color: '#111827'
  },
  section: {
    color: '#fff',
    fontSize: 40,
    fontWeight: '700',
    marginTop: 8
  },
  input: {
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 25
  },
  multiline: {
    minHeight: 140,
    textAlignVertical: 'top'
  },
  buttonWrap: {
    marginTop: 14
  }
});
