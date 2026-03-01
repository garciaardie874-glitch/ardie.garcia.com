import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function AppHeader({ subtitle }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AUTO RESCUE</Text>
      <Text style={styles.tagline}>RIGHT WHEN YOU NEED IT</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 4
  },
  title: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 1.2
  },
  tagline: {
    color: '#9ca3af',
    fontSize: 11,
    letterSpacing: 2.2
  },
  subtitle: {
    marginTop: 18,
    color: '#fff',
    fontSize: 42,
    fontWeight: '800'
  }
});
