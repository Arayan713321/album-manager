import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, shadows, spacing, typography } from '../constants/musicTheme';
import { useTheme } from '../contexts/ThemeContext';

interface Album {
    id: string;
    title: string;
    year: number;
    singers: string[];
    imageUrl?: string;
}

interface AlbumInsightsProps {
    albums: Album[];
}

export function AlbumInsights({ albums }: AlbumInsightsProps) {
    const { theme } = useTheme();
    const [isExpanded, setIsExpanded] = useState(false);

    const insights = useMemo(() => {
        if (albums.length === 0) {
            return null;
        }

        // Most frequent artist
        const artistCounts = albums.reduce((acc, album) => {
            album.singers.forEach(singer => {
                acc[singer] = (acc[singer] || 0) + 1;
            });
            return acc;
        }, {} as Record<string, number>);

        const mostFrequentArtist = Object.entries(artistCounts)
            .sort(([, a], [, b]) => b - a)[0];

        // Oldest and newest
        const sortedByYear = [...albums].sort((a, b) => a.year - b.year);
        const oldest = sortedByYear[0];
        const newest = sortedByYear[sortedByYear.length - 1];

        // Unique artists
        const uniqueArtists = new Set(albums.flatMap(a => a.singers)).size;

        return {
            totalAlbums: albums.length,
            mostFrequentArtist: mostFrequentArtist ? {
                name: mostFrequentArtist[0],
                count: mostFrequentArtist[1],
            } : null,
            oldest,
            newest,
            uniqueArtists,
        };
    }, [albums]);

    if (!insights) {
        return null;
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.surface }]}>
            <TouchableOpacity
                style={styles.header}
                onPress={() => setIsExpanded(!isExpanded)}
                activeOpacity={0.7}
            >
                <View style={styles.headerLeft}>
                    <Ionicons name="stats-chart" size={20} color={theme.primary} />
                    <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
                        Library Insights
                    </Text>
                </View>
                <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={theme.textSecondary}
                />
            </TouchableOpacity>

            {isExpanded && (
                <View style={styles.content}>
                    <View style={styles.grid}>
                        <View style={styles.insightCard}>
                            <Text style={[styles.insightValue, { color: theme.primary }]}>
                                {insights.totalAlbums}
                            </Text>
                            <Text style={[styles.insightLabel, { color: theme.textSecondary }]}>
                                Total Albums
                            </Text>
                        </View>

                        <View style={styles.insightCard}>
                            <Text style={[styles.insightValue, { color: theme.primary }]}>
                                {insights.uniqueArtists}
                            </Text>
                            <Text style={[styles.insightLabel, { color: theme.textSecondary }]}>
                                Unique Artists
                            </Text>
                        </View>

                        {insights.mostFrequentArtist && (
                            <View style={[styles.insightCard, styles.wideCard]}>
                                <Text style={[styles.insightValue, { color: theme.textPrimary }]} numberOfLines={1}>
                                    {insights.mostFrequentArtist.name}
                                </Text>
                                <Text style={[styles.insightLabel, { color: theme.textSecondary }]}>
                                    Most Featured ({insights.mostFrequentArtist.count} albums)
                                </Text>
                            </View>
                        )}

                        <View style={styles.insightCard}>
                            <Text style={[styles.insightValue, { color: theme.textPrimary }]} numberOfLines={1}>
                                {insights.oldest.title}
                            </Text>
                            <Text style={[styles.insightLabel, { color: theme.textSecondary }]}>
                                Oldest ({insights.oldest.year})
                            </Text>
                        </View>

                        <View style={styles.insightCard}>
                            <Text style={[styles.insightValue, { color: theme.textPrimary }]} numberOfLines={1}>
                                {insights.newest.title}
                            </Text>
                            <Text style={[styles.insightLabel, { color: theme.textSecondary }]}>
                                Newest ({insights.newest.year})
                            </Text>
                        </View>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: spacing.lg,
        marginVertical: spacing.md,
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        ...Platform.select({
            ios: shadows.small,
            android: { elevation: 2 },
            web: {
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            },
        }),
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.lg,
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
        }),
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    headerTitle: {
        fontSize: typography.sizes.body,
        fontWeight: typography.weights.semibold,
    },
    content: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.lg,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    insightCard: {
        flex: 1,
        minWidth: 140,
        padding: spacing.md,
    },
    wideCard: {
        minWidth: '100%',
    },
    insightValue: {
        fontSize: typography.sizes.h2,
        fontWeight: typography.weights.bold,
        marginBottom: spacing.xs,
    },
    insightLabel: {
        fontSize: typography.sizes.small,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
});
