import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';

export default function ReceiptScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Initial Payment Successful!</Text>
      <Text style={styles.subheading}>Your down payment has been completed.</Text>

      <View style={styles.receipt}>
        <Text style={styles.row}>Receipt ID: ARS256821</Text>
        <Text style={styles.row}>Service: Tire Replacement</Text>
        <Text style={styles.row}>Service fee: ₱4,000.00</Text>
        <Text style={styles.row}>Travel fee: ₱400.00</Text>
        <Text style={styles.row}>Initial payment (30%): ₱1,200.00</Text>
        <Text style={styles.row}>Balance due: ₱1,100.00</Text>
        <Text style={styles.row}>Technician: Kenneth David (Tire Specialist)</Text>
      </View>

      <PrimaryButton title="Track Mechanic" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 90,
    paddingHorizontal: 18,
    gap: 14
  },
  heading: {
    color: '#fff',
    fontSize: 46,
    fontWeight: '800',
    textAlign: 'center'
  },
  subheading: {
    color: '#d1d5db',
    textAlign: 'center',
    fontSize: 22
  },
  receipt: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    marginVertical: 6
  },
  row: {
    color: '#111827',
    fontSize: 22
  }
});
