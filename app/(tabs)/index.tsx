import { View, Text, FlatList, Modal, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { CITIES } from '@/constants/api';
import { saveSelectedCity, getSelectedCity } from '@/services/storageService';
import { LinearGradient } from 'expo-linear-gradient';
import { CityCard } from '@/components/CityCard';
import { GlassView } from '@/components/ui/GlassView';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function CitySelector() {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const colorScheme = useColorScheme();

  useEffect(() => {
    loadSelectedCity();
  }, []);

  const loadSelectedCity = async () => {
    const city = await getSelectedCity();
    setSelectedCity(city);
  };

  const handleCitySelect = async (cityId: string) => {
    await saveSelectedCity(cityId);
    setSelectedCity(cityId);
    // Optional: Add a small delay or feedback before navigating
    setTimeout(() => {
      router.push('/explore');
    }, 300);
  };

  return (
    <LinearGradient
      colors={colorScheme === 'dark' ? ['#0a0a12', '#1a1a2e'] : ['#f0f2f5', '#e1e5ea']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: Colors[colorScheme ?? 'light'].text }]}>
            City Pulse
          </Text>
          <Text style={[styles.subtitle, { color: Colors[colorScheme ?? 'light'].icon }]}>
            Select your city to get started
          </Text>
        </View>

        {/* City List */}
        <FlatList
          data={CITIES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <CityCard
              city={item}
              isSelected={selectedCity === item.id}
              onPress={() => handleCitySelect(item.id)}
            />
          )}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 40,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 100, // Space for bottom tab bar
  },
});
