import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export default function PrimaryButton({ title, onPress, variant = 'filled' }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'outline' && styles.outline,
        pressed && styles.pressed
      ]}
    >
      <Text style={[styles.text, variant === 'outline' && styles.outlineText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    borderRadius: 12,
    backgroundColor: '#e5e7eb',
    paddingVertical: 14,
    alignItems: 'center'
  },
  text: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827'
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#e5e7eb'
  },
  outlineText: {
    color: '#e5e7eb'
  },
  pressed: {
    opacity: 0.85
  }
});
