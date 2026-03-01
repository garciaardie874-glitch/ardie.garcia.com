import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ServiceCard({ title, icon, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.iconWrap}>{icon}</View>
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 140,
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },
  iconWrap: {
    minHeight: 52,
    justifyContent: 'center'
  },
  label: {
    color: '#111827',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '600'
  },
  pressed: {
    opacity: 0.88
  }
});
