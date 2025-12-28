/**
 * Animation Utilities
 * 
 * Centralized animation configurations and hooks for consistent,
 * performant animations throughout the app.
 */

import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated } from 'react-native';

// Animation timing constants
export const ANIMATION_DURATIONS = {
    fast: 150,
    normal: 300,
    slow: 600,
    card: 400,
};

// Spring animation configurations
export const SPRING_CONFIG = {
    gentle: {
        tension: 120,
        friction: 14,
        useNativeDriver: true,
    },
    bouncy: {
        tension: 180,
        friction: 12,
        useNativeDriver: true,
    },
    stiff: {
        tension: 200,
        friction: 20,
        useNativeDriver: true,
    },
};

/**
 * Fade-in with upward slide animation
 * Perfect for page/screen entrances
 */
export function useFadeInUp(duration = ANIMATION_DURATIONS.slow, delay = 0) {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        // Check for reduced motion preference
        AccessibilityInfo.isReduceMotionEnabled().then((isEnabled) => {
            if (isEnabled) {
                // Skip animation if reduced motion is enabled
                opacity.setValue(1);
                translateY.setValue(0);
                return;
            }

            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration,
                    delay,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: 0,
                    duration,
                    delay,
                    useNativeDriver: true,
                }),
            ]).start();
        });
    }, [opacity, translateY, duration, delay]);

    return { opacity, translateY };
}

/**
 * Staggered entrance animation for list items
 * Each item animates with a slight delay
 */
export function useStaggeredAnimation(
    index: number,
    staggerDelay = 50,
    maxDelay = 500
) {
    const opacity = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(0.9)).current;

    useEffect(() => {
        AccessibilityInfo.isReduceMotionEnabled().then((isEnabled) => {
            if (isEnabled) {
                opacity.setValue(1);
                scale.setValue(1);
                return;
            }

            // Cap the delay to avoid long waits for items far down the list
            const delay = Math.min(index * staggerDelay, maxDelay);

            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: ANIMATION_DURATIONS.card,
                    delay,
                    useNativeDriver: true,
                }),
                Animated.spring(scale, {
                    toValue: 1,
                    delay,
                    ...SPRING_CONFIG.gentle,
                }),
            ]).start();
        });
    }, [opacity, scale, index, staggerDelay, maxDelay]);

    return { opacity, scale };
}

/**
 * Simple fade-in animation
 */
export function useFadeIn(duration = ANIMATION_DURATIONS.normal, delay = 0) {
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        AccessibilityInfo.isReduceMotionEnabled().then((isEnabled) => {
            if (isEnabled) {
                opacity.setValue(1);
                return;
            }

            Animated.timing(opacity, {
                toValue: 1,
                duration,
                delay,
                useNativeDriver: true,
            }).start();
        });
    }, [opacity, duration, delay]);

    return opacity;
}

/**
 * Fade-in with custom delay - perfect for hero subtitle
 */
export function useFadeInWithDelay(delay = 300, duration = ANIMATION_DURATIONS.slow) {
    return useFadeIn(duration, delay);
}

/**
 * Scale + fade animation for search bar and buttons
 */
export function useScaleFadeIn(delay = 0, duration = ANIMATION_DURATIONS.slow) {
    const opacity = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(0.95)).current;

    useEffect(() => {
        AccessibilityInfo.isReduceMotionEnabled().then((isEnabled) => {
            if (isEnabled) {
                opacity.setValue(1);
                scale.setValue(1);
                return;
            }

            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration,
                    delay,
                    useNativeDriver: true,
                }),
                Animated.spring(scale, {
                    toValue: 1,
                    delay,
                    ...SPRING_CONFIG.gentle,
                }),
            ]).start();
        });
    }, [opacity, scale, delay, duration]);

    return { opacity, scale };
}

/**
 * Grouped animation for sections like pinned albums
 */
export function useGroupedAnimation(delay = 0) {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        AccessibilityInfo.isReduceMotionEnabled().then((isEnabled) => {
            if (isEnabled) {
                opacity.setValue(1);
                translateY.setValue(0);
                return;
            }

            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: ANIMATION_DURATIONS.slow,
                    delay,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: ANIMATION_DURATIONS.slow,
                    delay,
                    useNativeDriver: true,
                }),
            ]).start();
        });
    }, [opacity, translateY, delay]);

    return { opacity, translateY };
}

/**
 * Press animation for interactive elements
 */
export function createPressAnimation(animatedValue: Animated.Value) {
    return {
        onPressIn: () => {
            Animated.spring(animatedValue, {
                toValue: 0.95,
                ...SPRING_CONFIG.stiff,
            }).start();
        },
        onPressOut: () => {
            Animated.spring(animatedValue, {
                toValue: 1,
                ...SPRING_CONFIG.stiff,
            }).start();
        },
    };
}
