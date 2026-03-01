import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const messages = [
  { id: 1, from: 'mechanic', text: "Hello! I understand you're having an issue with your vehicle." },
  { id: 2, from: 'user', text: "I'm not sure. I think something is wrong with my wheel." },
  { id: 3, from: 'mechanic', text: "Please send a photo so I can diagnose what's broken." }
];

export default function ChatScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Online Consult</Text>
      <Text style={styles.subtitle}>Kenneth David • Rapide Angeles, Pampanga</Text>

      <ScrollView contentContainerStyle={styles.chatList}>
        {messages.map((message) => (
          <View
            key={message.id}
            style={[styles.bubble, message.from === 'user' ? styles.userBubble : styles.mechanicBubble]}
          >
            <Text style={[styles.bubbleText, message.from === 'user' ? styles.userText : styles.mechanicText]}>
              {message.text}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.bookBtn} onPress={() => navigation.navigate('Receipt')}>
          <Text style={styles.bookText}>Book a Roadside Repair</Text>
        </Pressable>
        <TextInput style={styles.input} placeholder="Type your message" placeholderTextColor="#9ca3af" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 80,
    paddingHorizontal: 16
  },
  title: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '700'
  },
  subtitle: {
    color: '#d1d5db',
    fontSize: 20,
    marginTop: 4,
    marginBottom: 12
  },
  chatList: {
    gap: 10,
    paddingBottom: 24
  },
  bubble: {
    borderRadius: 14,
    padding: 14,
    maxWidth: '80%'
  },
  mechanicBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#e5e7eb'
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#d1fae5'
  },
  bubbleText: {
    fontSize: 20
  },
  mechanicText: {
    color: '#111827'
  },
  userText: {
    color: '#111827'
  },
  footer: {
    gap: 10,
    paddingBottom: 20
  },
  bookBtn: {
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center'
  },
  bookText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827'
  },
  input: {
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 22
  }
});
