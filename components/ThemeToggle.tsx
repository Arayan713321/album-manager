import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, spacing, transitions } from '../constants/musicTheme';
import { useTheme } from '../contexts/ThemeContext';

export function ThemeToggle() {
    const { isDark, toggleTheme, theme } = useTheme();
    const [isHovered, setIsHovered] = useState(false);
    const rotateAnim = useState(new Animated.Value(0))[0];

    const handlePress = () => {
        Animated.sequence([
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: transitions.fast,
                useNativeDriver: true,
            }),
            Animated.timing(rotateAnim, {
                toValue: 0,
                duration: 0,
                useNativeDriver: true,
            }),
        ]).start();
        toggleTheme();
    };

    const rotation = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={handlePress}
                style={[
                    styles.button,
                    isHovered && { backgroundColor: theme.hover },
                ]}
                accessibilityLabel={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                accessibilityRole="button"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <Animated.View style={{ transform: [{ rotate: rotation }] }}>
                    <Ionicons
                        name={isDark ? 'sunny-outline' : 'moon-outline'}
                        size={22}
                        color={theme.textPrimary}
                    />
                </Animated.View>
            </TouchableOpacity>
            {isHovered && Platform.OS === 'web' && (
                <View style={[styles.tooltip, { backgroundColor: theme.surfaceElevated }]}>
                    <Text style={[styles.tooltipText, { color: theme.textPrimary }]}>
                        {isDark ? 'Light mode' : 'Dark mode'}
                    </Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    button: {
        padding: spacing.sm,
        borderRadius: borderRadius.md,
        ...Platform.select({
            web: {
                cursor: 'pointer',
                transition: `background-color ${transitions.fast}ms ${transitions.easing}`,
            },
        }),
    },
    tooltip: {
        position: 'absolute',
        top: '100%',
        right: 0,
        marginTop: spacing.xs,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.sm,
        ...Platform.select({
            web: {
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                whiteSpace: 'nowrap',
            },
        }),
    },
    tooltipText: {
        fontSize: 12,
        fontWeight: '500',
    },
});
