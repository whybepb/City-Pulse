import { BlurView, BlurViewProps } from 'expo-blur';
import { View, ViewProps, Platform, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface GlassViewProps extends ViewProps {
    intensity?: number;
    tint?: BlurViewProps['tint'];
}

export function GlassView({ style, intensity = 50, tint, children, ...props }: GlassViewProps) {
    const colorScheme = useColorScheme();
    const effectiveTint = tint || (colorScheme === 'dark' ? 'dark' : 'light');

    if (Platform.OS === 'android') {
        // Android doesn't support BlurView natively well in all cases, or sometimes behaves differently.
        // We can use a semi-transparent background as fallback if needed, or stick to BlurView if experimental support is good.
        // For now, let's try BlurView as it has improved on Android, but add a fallback background color just in case.
        return (
            <View
                style={[
                    {
                        backgroundColor: colorScheme === 'dark' ? 'rgba(30, 30, 40, 0.8)' : 'rgba(255, 255, 255, 0.8)',
                        overflow: 'hidden',
                    },
                    style,
                ]}
                {...props}>
                {children}
            </View>
        );
    }

    return (
        <BlurView
            intensity={intensity}
            tint={effectiveTint}
            style={[styles.container, style]}
            {...props}>
            {children}
        </BlurView>
    );
}

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
    },
});
