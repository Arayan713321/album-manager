import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Animated, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { musicTheme, spacing, typography } from '../constants/musicTheme';
import { selectPinnedAlbums } from '../redux/albumSlice';
import { useGroupedAnimation } from '../utils/animations';
import { AlbumCard } from './AlbumCard';

interface PinnedSectionProps {
    onAlbumPress: (albumId: string) => void;
}

export function PinnedSection({ onAlbumPress }: PinnedSectionProps) {
    const pinnedAlbums = useSelector(selectPinnedAlbums);
    const dispatch = useDispatch();

    // Grouped animation for entire section
    const { opacity, translateY } = useGroupedAnimation(400);

    if (pinnedAlbums.length === 0) {
        return null;
    }

    return (
        <Animated.View style={[styles.container, { opacity, transform: [{ translateY }] }]}>
            <View style={styles.header}>
                <View style={styles.titleContainer}>
                    <Ionicons name="bookmark" size={20} color={musicTheme.primary} />
                    <Text style={styles.title}>
                        Pinned Albums ({pinnedAlbums.length}/3)
                    </Text>
                </View>
            </View>

            <FlatList
                data={pinnedAlbums}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                    <TouchableOpacity
                        onPress={() => onAlbumPress(item.id)}
                        activeOpacity={0.9}
                    >
                        <AlbumCard
                            id={item.id}
                            title={item.title}
                            year={item.year}
                            singers={item.singers}
                            imageUrl={item.imageUrl}
                            index={index}
                        />
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.listContent}
            />
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.sm,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    title: {
        fontSize: typography.sizes.h3,
        fontWeight: typography.weights.bold,
        color: musicTheme.textPrimary,
    },
    listContent: {
        paddingHorizontal: spacing.md,
    },
});
