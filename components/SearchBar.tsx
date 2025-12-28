import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { borderRadius, spacing } from '../constants/musicTheme';
import { useTheme } from '../contexts/ThemeContext';

interface SearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
}

export function SearchBar({ value, onChangeText, placeholder = 'Search albums...' }: SearchBarProps) {
    const { theme } = useTheme();

    const handleClear = () => {
        onChangeText('');
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={[styles.inputContainer, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
                <Ionicons name="search-outline" size={20} color={theme.textTertiary} style={styles.searchIcon} />
                <TextInput
                    style={[styles.input, { color: theme.textPrimary }]}
                    placeholder={placeholder}
                    value={value}
                    onChangeText={onChangeText}
                    placeholderTextColor={theme.textTertiary}
                />
                {value.length > 0 && (
                    <TouchableOpacity onPress={handleClear} style={styles.clearButton} accessibilityLabel="Clear search">
                        <Ionicons name="close-circle" size={20} color={theme.textSecondary} />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: borderRadius.md,
        paddingHorizontal: spacing.md,
        borderWidth: 1,
    },
    searchIcon: {
        marginRight: spacing.sm,
    },
    input: {
        flex: 1,
        padding: spacing.md,
        fontSize: 16,
    },
    clearButton: {
        padding: spacing.xs,
        ...Platform.select({
            web: {
                cursor: 'pointer',
            },
        }),
    },
});
