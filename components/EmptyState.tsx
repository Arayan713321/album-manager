import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, spacing, typography } from '../constants/musicTheme';
import { useTheme } from '../contexts/ThemeContext';

interface EmptyStateProps {
    type: 'no-albums' | 'no-results';
    searchQuery?: string;
}

export function EmptyState({ type, searchQuery }: EmptyStateProps) {
    const { theme } = useTheme();
    const router = useRouter();

    const config = {
        'no-albums': {
            icon: 'musical-notes-outline' as const,
            title: 'Your library is empty',
            message: 'Start building your collection by adding your first album',
            actionText: 'Add Album',
            onAction: () => router.push('/create'),
        },
        'no-results': {
            icon: 'search-outline' as const,
            title: 'No albums found',
            message: searchQuery
                ? `No albums match "${searchQuery}". Try searching by artist or title.`
                : 'Try adjusting your search terms',
            actionText: 'Clear Search',
            onAction: undefined,
        },
    };

    const { icon, title, message, actionText, onAction } = config[type];

    return (
        <View style={styles.container}>
            <View style={[styles.iconContainer, { backgroundColor: theme.surface }]}>
                <Ionicons name={icon} size={48} color={theme.textTertiary} />
            </View>

            <Text style={[styles.title, { color: theme.textPrimary }]}>
                {title}
            </Text>

            <Text style={[styles.message, { color: theme.textSecondary }]}>
                {message}
            </Text>

            {onAction && (
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.primary }]}
                    onPress={onAction}
                    activeOpacity={0.8}
                >
                    <Ionicons name="add-circle-outline" size={20} color={theme.textPrimary} />
                    <Text style={[styles.buttonText, { color: theme.textPrimary }]}>
                        {actionText}
                    </Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.xxxl,
        paddingVertical: spacing.xxxl * 2,
    },
    iconContainer: {
        width: 96,
        height: 96,
        borderRadius: borderRadius.round,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.xl,
    },
    title: {
        fontSize: typography.sizes.h2,
        fontWeight: typography.weights.bold,
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
    message: {
        fontSize: typography.sizes.body,
        textAlign: 'center',
        lineHeight: typography.sizes.body * typography.lineHeights.relaxed,
        marginBottom: spacing.xxl,
        maxWidth: 400,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
        borderRadius: borderRadius.md,
    },
    buttonText: {
        fontSize: typography.sizes.body,
        fontWeight: typography.weights.semibold,
    },
});
