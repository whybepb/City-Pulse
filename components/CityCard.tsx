import { Pressable, Text, View, StyleSheet } from 'react-native';
import { GlassView } from '@/components/ui/GlassView';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

interface City {
    id: string;
    name: string;
    country: string;
    emoji: string;
}

interface CityCardProps {
    city: City;
    isSelected?: boolean;
    onPress: () => void;
}

export function CityCard({ city, isSelected, onPress }: CityCardProps) {
    const colorScheme = useColorScheme();
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
        scale.value = withSpring(0.95);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    return (
        <Pressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>
            <Animated.View style={[{ marginBottom: 16 }, animatedStyle]}>
                <GlassView
                    intensity={isSelected ? 80 : 40}
                    tint={colorScheme === 'dark' ? 'dark' : 'light'}
                    style={[
                        styles.card,
                        isSelected && { borderColor: Colors[colorScheme ?? 'light'].primary, borderWidth: 2 },
                    ]}>
                    <View style={styles.content}>
                        <View style={styles.leftSection}>
                            <Text style={styles.emoji}>{city.emoji}</Text>
                            <View>
                                <Text
                                    style={[
                                        styles.name,
                                        { color: isSelected ? Colors[colorScheme ?? 'light'].primary : Colors[colorScheme ?? 'light'].text },
                                    ]}>
                                    {city.name}
                                </Text>
                                <Text style={[styles.country, { color: Colors[colorScheme ?? 'light'].icon }]}>
                                    {city.country.toUpperCase()}
                                </Text>
                            </View>
                        </View>
                        {isSelected && (
                            <Ionicons
                                name="checkmark-circle"
                                size={24}
                                color={Colors[colorScheme ?? 'light'].primary}
                            />
                        )}
                    </View>
                </GlassView>
            </Animated.View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 20,
        borderRadius: 20,
        overflow: 'hidden',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    emoji: {
        fontSize: 40,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    country: {
        fontSize: 14,
        marginTop: 2,
    },
});
