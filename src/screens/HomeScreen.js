import React from 'react';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import ServiceCard from '../components/ServiceCard';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppHeader subtitle="Get Help Fast!" />
        <Text style={styles.caption}>Choose a Service:</Text>
        <View style={styles.grid}>
          <ServiceCard
            title="Consult"
            icon={<Feather name="message-square" size={56} color="#000" />}
            onPress={() => navigation.navigate('Chat')}
          />
          <ServiceCard
            title="Roadside Repair"
            icon={<MaterialCommunityIcons name="car-wrench" size={56} color="#000" />}
            onPress={() => navigation.navigate('ServiceRequest')}
          />
          <ServiceCard
            title="Towing Service"
            icon={<MaterialCommunityIcons name="tow-truck" size={56} color="#000" />}
            onPress={() => navigation.navigate('ServiceRequest')}
          />
          <ServiceCard
            title="Parts Delivery"
            icon={<MaterialCommunityIcons name="package-variant-closed" size={56} color="#000" />}
            onPress={() => navigation.navigate('ServiceRequest')}
          />
        </View>

        <Pressable style={styles.banner} onPress={() => navigation.navigate('ServiceRequest')}>
          <Text style={styles.bannerTitle}>₱200 Flatrate</Text>
          <Text style={styles.bannerSub}>Consult & Travel • Fast and reliable assistance</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 70,
    paddingBottom: 36,
    gap: 20
  },
  caption: {
    fontSize: 38,
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center'
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14
  },
  banner: {
    backgroundColor: '#e5e7eb',
    borderRadius: 16,
    padding: 20,
    marginTop: 10
  },
  bannerTitle: {
    fontSize: 48,
    color: '#1f2937',
    fontWeight: '900'
  },
  bannerSub: {
    fontSize: 24,
    color: '#1f2937',
    marginTop: 8
  }
});
