import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Linking, Modal, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, shadows, spacing, typography } from '../constants/musicTheme';
import { useTheme } from '../contexts/ThemeContext';

export type SortOption = 'year-asc' | 'year-desc' | 'title-asc' | 'title-desc';
export type ViewMode = 'list' | 'grid';

interface SortControlsProps {
    sortBy: SortOption;
    viewMode: ViewMode;
    onSortChange: (sort: SortOption) => void;
    onViewModeChange: (mode: ViewMode) => void;
}

const SORT_STORAGE_KEY = '@album_manager_sort';
const VIEW_STORAGE_KEY = '@album_manager_view';

export function SortControls({ sortBy, viewMode, onSortChange, onViewModeChange }: SortControlsProps) {
    const { theme } = useTheme();
    const [showSortMenu, setShowSortMenu] = useState(false);

    // Persist preferences
    useEffect(() => {
        AsyncStorage.setItem(SORT_STORAGE_KEY, sortBy);
    }, [sortBy]);

    useEffect(() => {
        AsyncStorage.setItem(VIEW_STORAGE_KEY, viewMode);
    }, [viewMode]);

    const sortOptions: { value: SortOption; label: string; icon: string }[] = [
        { value: 'year-desc', label: 'Year (Newest)', icon: 'arrow-down' },
        { value: 'year-asc', label: 'Year (Oldest)', icon: 'arrow-up' },
        { value: 'title-asc', label: 'Title (A-Z)', icon: 'arrow-up' },
        { value: 'title-desc', label: 'Title (Z-A)', icon: 'arrow-down' },
    ];

    const currentSort = sortOptions.find(opt => opt.value === sortBy);

    return (
        <View style={styles.container}>
            {/* Sort Button */}
            <TouchableOpacity
                style={[styles.button, { backgroundColor: theme.surface }]}
                onPress={() => setShowSortMenu(!showSortMenu)}
                activeOpacity={0.7}
            >
                <Ionicons name="funnel-outline" size={18} color={theme.textPrimary} />
                <Text style={[styles.buttonText, { color: theme.textPrimary }]}>
                    {currentSort?.label}
                </Text>
                <Ionicons
                    name={showSortMenu ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={theme.textSecondary}
                />
            </TouchableOpacity>

            {/* View Mode Toggle - Now available on all platforms */}
            <View style={[styles.viewToggle, { backgroundColor: theme.surface }]}>
                <TouchableOpacity
                    style={[
                        styles.viewButton,
                        viewMode === 'list' && { backgroundColor: theme.primary },
                    ]}
                    onPress={() => onViewModeChange('list')}
                    activeOpacity={0.7}
                >
                    <Ionicons
                        name="list"
                        size={18}
                        color={viewMode === 'list' ? theme.textPrimary : theme.textSecondary}
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    style={[
                        styles.viewButton,
                        viewMode === 'grid' && { backgroundColor: theme.primary },
                    ]}
                    onPress={() => onViewModeChange('grid')}
                    activeOpacity={0.7}
                >
                    <Ionicons
                        name="grid"
                        size={18}
                        color={viewMode === 'grid' ? theme.textPrimary : theme.textSecondary}
                    />
                </TouchableOpacity>
            </View>

            {/* Streaming Platform Quick Access Icons */}
            <View style={styles.platformIconsContainer}>
                <TouchableOpacity
                    onPress={() => {
                        const url = 'https://open.spotify.com/search';
                        if (Platform.OS === 'web') {
                            window.open(url, '_blank');
                        } else {
                            Linking.openURL(url);
                        }
                    }}
                    activeOpacity={0.6}
                    accessibilityLabel="Search on Spotify"
                >
                    <Ionicons name="musical-notes" size={16} color="#1DB954" style={styles.platformIcon} />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => {
                        const url = 'https://music.apple.com/browse';
                        if (Platform.OS === 'web') {
                            window.open(url, '_blank');
                        } else {
                            Linking.openURL(url);
                        }
                    }}
                    activeOpacity={0.6}
                    accessibilityLabel="Search on Apple Music"
                >
                    <Ionicons name="musical-note" size={16} color="#FA243C" style={styles.platformIcon} />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => {
                        const url = 'https://www.youtube.com/results?search_query=music';
                        if (Platform.OS === 'web') {
                            window.open(url, '_blank');
                        } else {
                            Linking.openURL(url);
                        }
                    }}
                    activeOpacity={0.6}
                    accessibilityLabel="Search on YouTube"
                >
                    <Ionicons name="play-circle" size={16} color="#FF0000" style={styles.platformIcon} />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => {
                        const url = 'https://www.jiosaavn.com/search';
                        if (Platform.OS === 'web') {
                            window.open(url, '_blank');
                        } else {
                            Linking.openURL(url);
                        }
                    }}
                    activeOpacity={0.6}
                    accessibilityLabel="Search on JioSaavn"
                >
                    <Ionicons name="headset" size={16} color="#2BC5B4" style={styles.platformIcon} />
                </TouchableOpacity>
            </View>

            {/* Sort Menu Modal */}
            <Modal
                visible={showSortMenu}
                transparent
                animationType="fade"
                onRequestClose={() => setShowSortMenu(false)}
            >
                <Pressable style={styles.modalOverlay} onPress={() => setShowSortMenu(false)}>
                    <View style={styles.menuContainer}>
                        <View style={[styles.menu, { backgroundColor: theme.surfaceElevated }]}>
                            {sortOptions.map((option) => (
                                <TouchableOpacity
                                    key={option.value}
                                    style={[
                                        styles.menuItem,
                                        sortBy === option.value && { backgroundColor: theme.hover },
                                    ]}
                                    onPress={() => {
                                        onSortChange(option.value);
                                        setShowSortMenu(false);
                                    }}
                                    activeOpacity={0.7}
                                >
                                    <Text style={[styles.menuText, { color: theme.textPrimary }]}>
                                        {option.label}
                                    </Text>
                                    {sortBy === option.value && (
                                        <Ionicons name="checkmark" size={18} color={theme.primary} />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
}

// Helper functions to load preferences
export async function loadSortPreference(): Promise<SortOption> {
    try {
        const saved = await AsyncStorage.getItem(SORT_STORAGE_KEY);
        return (saved as SortOption) || 'year-desc';
    } catch {
        return 'year-desc';
    }
}

export async function loadViewPreference(): Promise<ViewMode> {
    try {
        const saved = await AsyncStorage.getItem(VIEW_STORAGE_KEY);
        return (saved as ViewMode) || 'list';
    } catch {
        return 'list';
    }
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: spacing.sm,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.md,
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
        }),
    },
    buttonText: {
        fontSize: typography.sizes.caption,
        fontWeight: typography.weights.medium,
    },
    viewToggle: {
        flexDirection: 'row',
        borderRadius: borderRadius.md,
        padding: 2,
    },
    viewButton: {
        padding: spacing.sm,
        borderRadius: borderRadius.sm,
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
        }),
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        justifyContent: 'flex-start',
        paddingTop: 120,
    },
    menuContainer: {
        paddingHorizontal: spacing.lg,
    },
    menu: {
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        ...Platform.select({
            ios: shadows.medium,
            android: {
                elevation: 4,
            },
            web: {
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            },
        }),
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
        }),
    },
    menuText: {
        fontSize: typography.sizes.body,
    },
    platformIconsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        paddingHorizontal: spacing.sm,
    },
    platformIcon: {
        opacity: 0.7,
    },
});
