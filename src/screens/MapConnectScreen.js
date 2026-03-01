import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function MapConnectScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.mapMock}>
        <MaterialIcons name="location-on" size={42} color="#ef4444" />
        <Text style={styles.mapText}>Map integration placeholder</Text>
        <Text style={styles.mapSub}>Showing nearby auto shops in Angeles, Pampanga</Text>
      </View>

      <View style={styles.sheet}>
        <Text style={styles.sheetTitle}>Connecting you to a Mechanic</Text>
        <View style={styles.mechanicCard}>
          <Text style={styles.mechanicName}>Kenneth David (Tire Specialist)</Text>
          <Text style={styles.mechanicMeta}>Rapide Angeles, Pampanga • 1.5km • Available now</Text>
          <Text style={styles.price}>₱200</Text>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('Chat')}>
            <Text style={styles.actionText}>Consult</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={() => navigation.navigate('Receipt')}>
            <Text style={styles.actionText}>Roadside Repair</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  },
  mapMock: {
    flex: 1,
    backgroundColor: '#d1d5db',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 24
  },
  mapText: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '700'
  },
  mapSub: {
    color: '#374151',
    fontSize: 20,
    textAlign: 'center'
  },
  sheet: {
    backgroundColor: '#000',
    borderTopWidth: 1,
    borderColor: '#374151',
    padding: 16,
    gap: 12
  },
  sheetTitle: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '700'
  },
  mechanicCard: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 14,
    gap: 6
  },
  mechanicName: {
    fontSize: 25,
    fontWeight: '700',
    color: '#111827'
  },
  mechanicMeta: {
    fontSize: 20,
    color: '#374151'
  },
  price: {
    fontSize: 28,
    color: '#111827',
    fontWeight: '800'
  },
  actions: {
    flexDirection: 'row',
    gap: 12
  },
  actionBtn: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#e5e7eb',
    paddingVertical: 14,
    alignItems: 'center'
  },
  actionText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827'
  }
});
