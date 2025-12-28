import React, { useMemo, useState } from 'react';
import {
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { borderRadius, musicTheme, spacing, typography } from '../../constants/musicTheme';
import singersData from '../../data/singers.json';

interface SingerAutoSuggestProps {
    label: string;
    selectedSingers: string[];
    onSingersChange: (singers: string[]) => void;
    error?: string | null;
}

export function SingerAutoSuggest({
    label,
    selectedSingers,
    onSingersChange,
    error,
}: SingerAutoSuggestProps) {
    const [inputValue, setInputValue] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Filter suggestions based on input
    const suggestions = useMemo(() => {
        if (!inputValue.trim()) return [];

        const filtered = singersData.filter(
            (singer) =>
                singer.toLowerCase().includes(inputValue.toLowerCase()) &&
                !selectedSingers.includes(singer)
        );

        // Return top 5 suggestions
        return filtered.slice(0, 5);
    }, [inputValue, selectedSingers]);

    const handleAddSinger = (singer: string) => {
        if (singer.trim() && !selectedSingers.includes(singer.trim())) {
            onSingersChange([...selectedSingers, singer.trim()]);
            setInputValue('');
            setShowSuggestions(false);
        }
    };

    const handleRemoveSinger = (singerToRemove: string) => {
        onSingersChange(selectedSingers.filter((s) => s !== singerToRemove));
    };

    const handleInputChange = (text: string) => {
        setInputValue(text);
        setShowSuggestions(text.trim().length > 0);
    };

    const handleSubmitEditing = () => {
        if (inputValue.trim()) {
            handleAddSinger(inputValue);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            {/* Selected singers as chips */}
            {selectedSingers.length > 0 && (
                <View style={styles.chipsContainer}>
                    {selectedSingers.map((singer, index) => (
                        <View key={index} style={styles.chip}>
                            <Text style={styles.chipText}>{singer}</Text>
                            <TouchableOpacity onPress={() => handleRemoveSinger(singer)}>
                                <Text style={styles.chipRemove}>×</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            )}

            {/* Input field */}
            <TextInput
                style={[styles.input, error ? styles.inputError : null]}
                placeholder="Type singer name..."
                value={inputValue}
                onChangeText={handleInputChange}
                onSubmitEditing={handleSubmitEditing}
                onFocus={() => setShowSuggestions(inputValue.trim().length > 0)}
            />

            {error && <Text style={styles.errorText}>{error}</Text>}

            {/* Suggestions dropdown */}
            {showSuggestions && suggestions.length > 0 && (
                <View style={styles.suggestionsContainer}>
                    <ScrollView style={styles.suggestionsList} keyboardShouldPersistTaps="handled">
                        {suggestions.map((singer, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.suggestionItem}
                                onPress={() => handleAddSinger(singer)}
                            >
                                <Text style={styles.suggestionText}>{singer}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            )}

            <Text style={styles.hint}>
                Type to search from suggestions or press Enter to add manually
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        position: 'relative',
        zIndex: 1,
    },
    label: {
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.medium,
        color: musicTheme.textSecondary,
        marginBottom: spacing.sm,
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 8,
        gap: 8,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: musicTheme.primary,
        borderRadius: borderRadius.lg,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        marginRight: spacing.sm,
        marginBottom: spacing.sm,
    },
    chipText: {
        color: musicTheme.textPrimary,
        fontSize: typography.sizes.sm,
        marginRight: spacing.xs,
    },
    chipRemove: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        lineHeight: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: musicTheme.border,
        backgroundColor: musicTheme.surfaceElevated,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        fontSize: typography.sizes.md,
        color: musicTheme.textPrimary,
    },
    inputError: {
        borderColor: musicTheme.error,
    },
    errorText: {
        fontSize: typography.sizes.xs,
        color: musicTheme.error,
        marginTop: spacing.xs,
    },
    hint: {
        fontSize: typography.sizes.xs,
        color: musicTheme.textTertiary,
        marginTop: spacing.xs,
        fontStyle: 'italic',
    },
    suggestionsContainer: {
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        marginTop: 4,
        maxHeight: 200,
        zIndex: 1000,
        ...Platform.select({
            web: {
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
            },
            default: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.15,
                shadowRadius: 4,
                elevation: 5,
            },
        }),
    },
    suggestionsList: {
        maxHeight: 200,
    },
    suggestionItem: {
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    suggestionText: {
        fontSize: 16,
        color: '#000',
    },
});
