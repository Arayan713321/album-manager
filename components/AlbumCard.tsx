import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Alert, Animated, Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { borderRadius, shadows, spacing, transitions, typography } from '../constants/musicTheme';
import { useTheme } from '../contexts/ThemeContext';
import { selectIsFavorite, selectIsPinned, selectPinCount, toggleFavorite, togglePin } from '../redux/albumSlice';
import { useStaggeredAnimation } from '../utils/animations';
import { fetchAlbumCover, getPlaceholderImage } from '../utils/imageService';
import { SkeletonLoader } from './SkeletonLoader';

interface AlbumCardProps {
    id: string;
    title: string;
    year: number;
    singers: string[];
    imageUrl?: string;
    index?: number; // For staggered animation
}

export function AlbumCard({ id, title, year, singers, imageUrl, index = 0 }: AlbumCardProps) {
    const { theme } = useTheme();
    const dispatch = useDispatch();
    const isFavorite = useSelector(selectIsFavorite(id));
    const isPinned = useSelector(selectIsPinned(id));
    const pinCount = useSelector(selectPinCount);
    const [coverImage, setCoverImage] = useState<string>(imageUrl || getPlaceholderImage());
    const [imageLoading, setImageLoading] = useState(true);
    const scaleAnim = useState(new Animated.Value(1))[0];
    const [isHovered, setIsHovered] = useState(false);

    // Staggered entrance animation
    const { opacity: entranceOpacity, scale: entranceScale } = useStaggeredAnimation(index);

    // Hover animation (web)
    const hoverElevation = useState(new Animated.Value(0))[0];

    useEffect(() => {
        if (!imageUrl) {
            const primaryArtist = singers[0];
            fetchAlbumCover(title, primaryArtist).then((url) => {
                setCoverImage(url);
            });
        }
    }, [title, singers, imageUrl]);

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.98,
            useNativeDriver: true,
            speed: 50,
            bounciness: 4,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
            speed: 50,
            bounciness: 4,
        }).start();
    };

    const handleFavoritePress = (e: any) => {
        e.stopPropagation();
        dispatch(toggleFavorite(id));
    };

    const handlePinPress = (e: any) => {
        e.stopPropagation();
        if (!isPinned && pinCount >= 3) {
            Alert.alert(
                'Pin Limit Reached',
                'You can only pin up to 3 albums. Please unpin an album first.',
                [{ text: 'OK' }]
            );
            return;
        }
        dispatch(togglePin(id));
    };

    // Hover handlers (web)
    const handleMouseEnter = () => {
        if (Platform.OS === 'web') {
            setIsHovered(true);
            Animated.spring(hoverElevation, {
                toValue: 1,
                tension: 200,
                friction: 20,
                useNativeDriver: true,
            }).start();
        }
    };

    const handleMouseLeave = () => {
        if (Platform.OS === 'web') {
            setIsHovered(false);
            Animated.spring(hoverElevation, {
                toValue: 0,
                tension: 200,
                friction: 20,
                useNativeDriver: true,
            }).start();
        }
    };

    return (
        <Animated.View
            style={[
                styles.card,
                {
                    backgroundColor: theme.surface,
                    transform: [
                        { scale: scaleAnim },
                        { scale: entranceScale },
                        { translateY: Animated.multiply(hoverElevation, -4) },
                    ],
                    opacity: entranceOpacity,
                },
                Platform.select({
                    web: {
                        boxShadow: isHovered
                            ? '0 8px 24px rgba(0, 0, 0, 0.15)'
                            : '0 2px 8px rgba(0, 0, 0, 0.1)',
                        transition: `all ${transitions.normal}ms ${transitions.easing}`,
                    },
                }),
            ]}
            onTouchStart={handlePressIn}
            onTouchEnd={handlePressOut}
            // @ts-ignore - web-only props
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Album Cover with Overlay */}
            <View style={styles.imageContainer}>
                {/* Pin Button - Top Left */}
                <TouchableOpacity
                    style={styles.pinButton}
                    onPress={handlePinPress}
                    activeOpacity={0.7}
                >
                    <Ionicons
                        name={isPinned ? "bookmark" : "bookmark-outline"}
                        size={18}
                        color={isPinned ? theme.accent : theme.textSecondary}
                    />
                </TouchableOpacity>

                {/* Favorite Button - Top Right */}
                <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={handleFavoritePress}
                    activeOpacity={0.7}
                >
                    <Ionicons
                        name={isFavorite ? "heart" : "heart-outline"}
                        size={18}
                        color={isFavorite ? "#FF6B6B" : theme.textSecondary}
                    />
                </TouchableOpacity>

                {imageLoading && (
                    <View style={styles.skeletonContainer}>
                        <SkeletonLoader width={120} height={120} borderRadius={borderRadius.md} />
                    </View>
                )}
                <Image
                    source={{ uri: coverImage }}
                    style={[styles.image, imageLoading && styles.imageHidden]}
                    resizeMode="cover"
                    onLoadEnd={() => setImageLoading(false)}
                />
                {!imageLoading && (
                    <View style={[styles.imageOverlay, { backgroundColor: theme.overlay }]} />
                )}
            </View>

            {/* Album Info */}
            <View style={styles.content}>
                <Text
                    style={[styles.title, { color: theme.textPrimary }]}
                    numberOfLines={2}
                >
                    {title}
                </Text>
                <Text
                    style={[styles.singers, { color: theme.textSecondary }]}
                    numberOfLines={1}
                >
                    {singers.join(', ')}
                </Text>
                <View style={styles.footer}>
                    <View style={[styles.yearBadge, { backgroundColor: theme.accent }]}>
                        <Text style={[styles.year, { color: theme.textTertiary }]}>{year}</Text>
                    </View>
                </View>
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    card: {
        ...shadows.medium,
        borderRadius: borderRadius.lg,
        marginVertical: spacing.md,
        marginHorizontal: spacing.sm,
        overflow: 'hidden',
        flexDirection: 'row',
    },
    imageContainer: {
        width: 120,
        height: 120,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    imageHidden: {
        opacity: 0,
    },
    imageOverlay: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.1,
    },
    skeletonContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        padding: spacing.md,
        justifyContent: 'space-between',
    },
    title: {
        fontSize: typography.sizes.body,
        fontWeight: typography.weights.bold,
        marginBottom: spacing.xs,
        lineHeight: typography.sizes.body * typography.lineHeights.tight,
    },
    singers: {
        fontSize: typography.sizes.caption,
        marginBottom: spacing.sm,
        lineHeight: typography.sizes.caption * typography.lineHeights.normal,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    yearBadge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.sm,
    },
    year: {
        fontSize: typography.sizes.small,
        fontWeight: typography.weights.medium,
    },
    pinButton: {
        position: 'absolute',
        top: spacing.sm,
        left: spacing.sm,
        zIndex: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: borderRadius.sm,
        padding: spacing.xs,
    },
    favoriteButton: {
        position: 'absolute',
        top: spacing.sm,
        right: spacing.sm,
        zIndex: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        borderRadius: borderRadius.sm,
        padding: spacing.xs,
    },
});
