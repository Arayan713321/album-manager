import React, { useState } from 'react';
import { Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, musicTheme, spacing, typography } from '../../constants/musicTheme';

interface YearPickerProps {
    label: string;
    selectedYear: number | null;
    onYearChange: (year: number) => void;
    error?: string | null;
}

export function YearPicker({ label, selectedYear, onYearChange, error }: YearPickerProps) {
    const [isModalVisible, setIsModalVisible] = useState(false);

    // Generate years from 1990 to 2030
    const years = Array.from({ length: 2030 - 1990 + 1 }, (_, i) => 1990 + i);

    const handleYearSelect = (year: number) => {
        onYearChange(year);
        setIsModalVisible(false);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity
                style={[styles.picker, error ? styles.pickerError : null]}
                onPress={() => setIsModalVisible(true)}
            >
                <Text style={[styles.pickerText, !selectedYear && styles.placeholder]}>
                    {selectedYear ? selectedYear.toString() : 'Select year'}
                </Text>
                <Text style={styles.arrow}>▼</Text>
            </TouchableOpacity>
            {error && <Text style={styles.errorText}>{error}</Text>}

            <Modal
                visible={isModalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setIsModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setIsModalVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Select Publishing Year</Text>
                        <ScrollView style={styles.yearList}>
                            {years.reverse().map((year) => (
                                <TouchableOpacity
                                    key={year}
                                    style={[
                                        styles.yearItem,
                                        selectedYear === year && styles.yearItemSelected,
                                    ]}
                                    onPress={() => handleYearSelect(year)}
                                >
                                    <Text
                                        style={[
                                            styles.yearText,
                                            selectedYear === year && styles.yearTextSelected,
                                        ]}
                                    >
                                        {year}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setIsModalVisible(false)}
                        >
                            <Text style={styles.closeButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: typography.sizes.sm,
        fontWeight: typography.weights.medium,
        color: musicTheme.textSecondary,
        marginBottom: spacing.sm,
    },
    picker: {
        borderWidth: 1,
        borderColor: musicTheme.border,
        backgroundColor: musicTheme.surfaceElevated,
        borderRadius: borderRadius.md,
        padding: spacing.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pickerError: {
        borderColor: musicTheme.error,
    },
    pickerText: {
        fontSize: typography.sizes.md,
        color: musicTheme.textPrimary,
    },
    placeholder: {
        color: musicTheme.textTertiary,
    },
    arrow: {
        fontSize: 12,
        color: '#666',
    },
    errorText: {
        fontSize: 12,
        color: '#ff3b30',
        marginTop: 4,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        width: '80%',
        maxWidth: 400,
        maxHeight: '70%',
        ...Platform.select({
            web: {
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            },
            default: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 4,
                elevation: 5,
            },
        }),
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
        textAlign: 'center',
    },
    yearList: {
        maxHeight: 300,
    },
    yearItem: {
        padding: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    yearItemSelected: {
        backgroundColor: '#007AFF',
    },
    yearText: {
        fontSize: 16,
        textAlign: 'center',
        color: '#000',
    },
    yearTextSelected: {
        color: '#fff',
        fontWeight: '600',
    },
    closeButton: {
        marginTop: 16,
        padding: 12,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        alignItems: 'center',
    },
    closeButtonText: {
        fontSize: 16,
        color: '#007AFF',
        fontWeight: '600',
    },
});
