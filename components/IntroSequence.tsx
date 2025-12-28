import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Dimensions, StyleSheet, Text } from 'react-native';
import { musicTheme, typography } from '../constants/musicTheme';

interface IntroSequenceProps {
    onComplete: () => void;
    skip?: boolean;
}

const { width, height } = Dimensions.get('window');

export function IntroSequence({ onComplete, skip = false }: IntroSequenceProps) {
    // Animation values
    const backgroundOpacity = useRef(new Animated.Value(0)).current;
    const logoScale = useRef(new Animated.Value(0.8)).current;
    const logoOpacity = useRef(new Animated.Value(0)).current;
    const slideY = useRef(new Animated.Value(0)).current;
    const contentOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (skip) {
            onComplete();
            return;
        }

        // Check for reduced motion
        AccessibilityInfo.isReduceMotionEnabled().then((isEnabled) => {
            if (isEnabled) {
                // Skip animations if reduced motion is enabled
                onComplete();
                return;
            }

            // 5-Stage Animation Sequence
            Animated.sequence([
                // Stage 1: Dark screen fade-in (0-400ms)
                Animated.timing(backgroundOpacity, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),

                // Stage 2: Logo scale + fade (400-1200ms)
                Animated.parallel([
                    Animated.timing(logoScale, {
                        toValue: 1,
                        duration: 800,
                        useNativeDriver: true,
                    }),
                    Animated.timing(logoOpacity, {
                        toValue: 1,
                        duration: 800,
                        useNativeDriver: true,
                    }),
                ]),

                // Stage 3: Pause (1200-1500ms)
                Animated.delay(300),

                // Stage 4: Slide out (1500-2000ms)
                Animated.parallel([
                    Animated.timing(slideY, {
                        toValue: -height,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(logoOpacity, {
                        toValue: 0,
                        duration: 400,
                        useNativeDriver: true,
                    }),
                ]),

                // Stage 5: Content fade-in happens in parent
                Animated.delay(100),
            ]).start(() => {
                onComplete();
            });
        });
    }, [skip, onComplete]);

    if (skip) {
        return null;
    }

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    opacity: backgroundOpacity,
                    transform: [{ translateY: slideY }],
                },
            ]}
        >
            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        opacity: logoOpacity,
                        transform: [{ scale: logoScale }],
                    },
                ]}
            >
                <Text style={styles.appName}>Album Manager</Text>
                <Text style={styles.tagline}>Your Sound. Your Collection.</Text>
            </Animated.View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: musicTheme.background,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
    },
    logoContainer: {
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    appName: {
        fontSize: 42,
        fontWeight: typography.weights.bold,
        color: musicTheme.primary,
        letterSpacing: 1,
        marginBottom: 12,
        textAlign: 'center',
    },
    tagline: {
        fontSize: 16,
        fontWeight: typography.weights.medium,
        color: musicTheme.textSecondary,
        letterSpacing: 0.5,
        textAlign: 'center',
    },
});
