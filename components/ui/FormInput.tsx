import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { borderRadius, musicTheme, spacing, typography } from '../../constants/musicTheme';

interface FormInputProps extends TextInputProps {
    label: string;
    error?: string | null;
    value: string;
    onChangeText: (text: string) => void;
}

export function FormInput({ label, error, value, onChangeText, ...props }: FormInputProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[styles.input, error ? styles.inputError : null]}
                value={value}
                onChangeText={onChangeText}
                placeholderTextColor={musicTheme.textTertiary}
                {...props}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.lg,
    },
    label: {
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.medium,
        color: musicTheme.textSecondary,
        marginBottom: spacing.sm,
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
});
