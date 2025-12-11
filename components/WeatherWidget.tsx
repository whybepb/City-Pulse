import { View, Text, StyleSheet, Image } from 'react-native';
import { GlassView } from './ui/GlassView'; // Assuming this exists based on context
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { WeatherData } from '@/services/weatherService';
import { Ionicons } from '@expo/vector-icons';

interface WeatherWidgetProps {
    weather: WeatherData | null;
    loading: boolean;
}

export const WeatherWidget = ({ weather, loading }: WeatherWidgetProps) => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    if (loading || !weather) {
        return (
            <GlassView intensity={20} style={styles.container}>
                <Text style={[styles.loadingText, { color: theme.icon }]}>Loading weather...</Text>
            </GlassView>
        );
    }

    return (
        <GlassView intensity={20} style={styles.container}>
            <View style={styles.content}>
                <View style={styles.mainInfo}>
                    <Image
                        source={{ uri: `https://openweathermap.org/img/wn/${weather.icon}@2x.png` }}
                        style={styles.icon}
                    />
                    <View>
                        <Text style={[styles.temp, { color: theme.text }]}>{weather.temp}°</Text>
                        <Text style={[styles.condition, { color: theme.icon }]}>{weather.condition}</Text>
                    </View>
                </View>

                <View style={styles.details}>
                    <View style={styles.detailItem}>
                        <Ionicons name="water-outline" size={16} color={theme.icon} />
                        <Text style={[styles.detailText, { color: theme.icon }]}>{weather.humidity}%</Text>
                    </View>
                    <View style={styles.detailItem}>
                        <Ionicons name="filter-outline" size={16} color={theme.icon} />
                        <Text style={[styles.detailText, { color: theme.icon }]}>{weather.windSpeed} m/s</Text>
                    </View>
                </View>
            </View>
        </GlassView>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
        padding: 16,
        overflow: 'hidden',
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    mainInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        width: 60,
        height: 60,
    },
    temp: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    loadingText: {
        textAlign: 'center',
        padding: 10,
    },
    condition: {
        fontSize: 14,
        textTransform: 'capitalize',
    },
    details: {
        alignItems: 'flex-end',
        gap: 4,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    detailText: {
        fontSize: 12,
    },
});
