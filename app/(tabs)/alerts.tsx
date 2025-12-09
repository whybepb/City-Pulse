import { View, Text, FlatList, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
import { EmergencyAlert } from '@/types/news';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassView } from '@/components/ui/GlassView';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const MOCK_ALERTS: EmergencyAlert[] = [
  {
    id: '1',
    title: 'Severe Weather Warning',
    description: 'Heavy rainfall expected in the next 24 hours. Stay indoors and avoid low-lying areas.',
    severity: 'high',
    timestamp: new Date().toISOString(),
    city: 'New York',
    category: 'Weather',
  },
  {
    id: '2',
    title: 'Traffic Advisory',
    description: 'Major highway closure due to construction. Plan alternate routes.',
    severity: 'medium',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    city: 'Los Angeles',
    category: 'Traffic',
  },
  {
    id: '3',
    title: 'Public Health Update',
    description: 'Free COVID-19 vaccination drive at community center this weekend.',
    severity: 'low',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    city: 'Chicago',
    category: 'Health',
  },
  {
    id: '4',
    title: 'Emergency Maintenance',
    description: 'Water supply will be temporarily shut off from 2 PM to 6 PM for maintenance.',
    severity: 'medium',
    timestamp: new Date(Date.now() - 10800000).toISOString(),
    city: 'Houston',
    category: 'Utilities',
  },
];

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'critical':
      return { color: '#FF3B30', icon: 'warning' };
    case 'high':
      return { color: '#FF9500', icon: 'alert-circle' };
    case 'medium':
      return { color: '#FFCC00', icon: 'alert-triangle' };
    default:
      return { color: '#34C759', icon: 'information-circle' };
  }
};

export default function EmergencyAlertsScreen() {
  const [selectedSeverity, setSelectedSeverity] = useState<string | null>(null);
  const colorScheme = useColorScheme();

  const filteredAlerts = selectedSeverity
    ? MOCK_ALERTS.filter(alert => alert.severity === selectedSeverity)
    : MOCK_ALERTS;

  const renderAlert = ({ item }: { item: EmergencyAlert }) => {
    const { color, icon } = getSeverityColor(item.severity);

    return (
      <GlassView
        intensity={30}
        style={[styles.alertCard, { borderLeftColor: color, borderLeftWidth: 4 }]}
      >
        <View style={styles.alertHeader}>
          <View style={styles.alertTitleRow}>
            <Ionicons name={icon as any} size={24} color={color} style={{ marginRight: 8 }} />
            <Text style={[styles.alertTitle, { color: Colors[colorScheme ?? 'light'].text }]}>
              {item.title}
            </Text>
          </View>
          <View style={[styles.badge, { backgroundColor: color + '20' }]}>
            <Text style={[styles.badgeText, { color: color }]}>{item.severity.toUpperCase()}</Text>
          </View>
        </View>

        <Text style={[styles.alertDescription, { color: Colors[colorScheme ?? 'light'].text }]}>
          {item.description}
        </Text>

        <View style={[styles.alertFooter, { borderColor: Colors[colorScheme ?? 'light'].border }]}>
          <View style={styles.footerItem}>
            <Ionicons name="location-outline" size={14} color={Colors[colorScheme ?? 'light'].icon} />
            <Text style={[styles.footerText, { color: Colors[colorScheme ?? 'light'].icon }]}> {item.city}</Text>
          </View>
          <View style={styles.footerItem}>
            <Ionicons name="time-outline" size={14} color={Colors[colorScheme ?? 'light'].icon} />
            <Text style={[styles.footerText, { color: Colors[colorScheme ?? 'light'].icon }]}> {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
          </View>
        </View>
      </GlassView>
    );
  };

  return (
    <LinearGradient
      colors={colorScheme === 'dark' ? ['#0a0a12', '#1a1a2e'] : ['#f0f2f5', '#e1e5ea']}
      style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.headerTitle, { color: Colors[colorScheme ?? 'light'].text }]}>Emergency Alerts</Text>
            <Text style={[styles.headerSubtitle, { color: Colors[colorScheme ?? 'light'].icon }]}>
              {filteredAlerts.length} active alert{filteredAlerts.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>

        {/* Severity Filter */}
        <View style={styles.filterContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContent}
          >
            <Pressable
              onPress={() => setSelectedSeverity(null)}
              style={[
                styles.filterChip,
                selectedSeverity === null ? { backgroundColor: Colors[colorScheme ?? 'light'].primary } : { backgroundColor: 'rgba(150,150,150,0.2)' }
              ]}
            >
              <Text style={[
                styles.filterText,
                selectedSeverity === null ? { color: '#fff' } : { color: Colors[colorScheme ?? 'light'].text }
              ]}>
                All
              </Text>
            </Pressable>
            {['critical', 'high', 'medium', 'low'].map((severity) => (
              <Pressable
                key={severity}
                onPress={() => setSelectedSeverity(severity)}
                style={[
                  styles.filterChip,
                  selectedSeverity === severity ? { backgroundColor: getSeverityColor(severity).color } : { backgroundColor: 'rgba(150,150,150,0.2)' }
                ]}
              >
                <Text style={[
                  styles.filterText,
                  { color: selectedSeverity === severity ? '#fff' : Colors[colorScheme ?? 'light'].text, textTransform: 'capitalize' }
                ]}>
                  {severity}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Alerts List */}
        <FlatList
          data={filteredAlerts}
          keyExtractor={(item) => item.id}
          renderItem={renderAlert}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.centerContent}>
              <Ionicons name="checkmark-circle" size={64} color={Colors[colorScheme ?? 'light'].primary} />
              <Text style={[styles.emptyTitle, { color: Colors[colorScheme ?? 'light'].text }]}>
                No Alerts
              </Text>
              <Text style={[styles.emptySubtitle, { color: Colors[colorScheme ?? 'light'].icon }]}>
                No {selectedSeverity || ''} emergency alerts at this time
              </Text>
            </View>
          }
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
    paddingTop: 10,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  filterContainer: {
    paddingBottom: 16,
  },
  filterContent: {
    paddingHorizontal: 24,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  filterText: {
    fontWeight: '600',
  },
  listContent: {
    padding: 24,
    paddingTop: 0,
    paddingBottom: 100,
  },
  alertCard: {
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  alertTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  alertDescription: {
    fontSize: 16,
    marginBottom: 16,
    lineHeight: 22,
  },
  alertFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    marginLeft: 4,
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    textAlign: 'center',
    fontSize: 16,
  },
});
