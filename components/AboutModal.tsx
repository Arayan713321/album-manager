import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, shadows, spacing, typography } from '../constants/musicTheme';
import { useTheme } from '../contexts/ThemeContext';

interface AboutModalProps {
    visible: boolean;
    onClose: () => void;
}

export function AboutModal({ visible, onClose }: AboutModalProps) {
    const { theme } = useTheme();

    const techStack = [
        { name: 'Expo Router', icon: 'navigate-circle-outline' },
        { name: 'React Native', icon: 'logo-react' },
        { name: 'Redux Toolkit', icon: 'layers-outline' },
        { name: 'TypeScript', icon: 'code-slash-outline' },
        { name: 'iTunes API', icon: 'musical-notes-outline' },
    ];

    const features = [
        'Search & Filter Albums',
        'Album Cover Images',
        'Light & Dark Themes',
        'Interactive UI',
        'Smart Insights',
        'Responsive Design',
    ];

    return (
        <Modal
            visible={visible}
            animationType="fade"
            transparent
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={[styles.modal, { backgroundColor: theme.backgroundElevated }]}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View style={styles.headerLeft}>
                            <View style={[styles.iconCircle, { backgroundColor: theme.primary }]}>
                                <Ionicons name="musical-notes" size={24} color={theme.textPrimary} />
                            </View>
                            <View>
                                <Text style={[styles.title, { color: theme.textPrimary }]}>
                                    Album Manager
                                </Text>
                                <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                                    Your Personal Music Collection
                                </Text>
                            </View>
                        </View>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.textSecondary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                        {/* Description */}
                        <Text style={[styles.description, { color: theme.textSecondary }]}>
                            A modern, feature-rich album management application built with cutting-edge technologies.
                            Organize your music collection, discover insights, and enjoy a beautiful user experience.
                        </Text>

                        {/* Features */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
                                ✨ Features
                            </Text>
                            <View style={styles.featureGrid}>
                                {features.map((feature, index) => (
                                    <View key={index} style={[styles.featureChip, { backgroundColor: theme.surface }]}>
                                        <Ionicons name="checkmark-circle" size={16} color={theme.primary} />
                                        <Text style={[styles.featureText, { color: theme.textPrimary }]}>
                                            {feature}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Tech Stack */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
                                🛠️ Built With
                            </Text>
                            <View style={styles.techGrid}>
                                {techStack.map((tech, index) => (
                                    <View key={index} style={[styles.techCard, { backgroundColor: theme.surface }]}>
                                        <Ionicons name={tech.icon as any} size={24} color={theme.primary} />
                                        <Text style={[styles.techText, { color: theme.textPrimary }]}>
                                            {tech.name}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Credits */}
                        <View style={styles.section}>
                            <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
                                👨‍💻 Developer
                            </Text>
                            <View style={[styles.creditCard, { backgroundColor: theme.surface }]}>
                                <View style={[styles.avatarCircle, { backgroundColor: theme.primary }]}>
                                    <Text style={[styles.avatarText, { color: theme.textPrimary }]}>
                                        AK
                                    </Text>
                                </View>
                                <View style={styles.creditInfo}>
                                    <Text style={[styles.creditName, { color: theme.textPrimary }]}>
                                        Arayan Kumar Shaw
                                    </Text>
                                    <Text style={[styles.creditEmail, { color: theme.textSecondary }]}>
                                        arayan713321@gmail.com
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {/* Footer */}
                        <View style={styles.footer}>
                            <Text style={[styles.footerText, { color: theme.textTertiary }]}>
                                Made with ❤️ using React Native & Expo
                            </Text>
                            <Text style={[styles.version, { color: theme.textTertiary }]}>
                                Version 1.0.0
                            </Text>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.xl,
    },
    modal: {
        width: '100%',
        maxWidth: 500,
        maxHeight: '90%',
        borderRadius: borderRadius.xl,
        ...Platform.select({
            ios: shadows.modal,
            android: { elevation: 12 },
            web: {
                boxShadow: '0 12px 24px rgba(0, 0, 0, 0.4)',
            },
        }),
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: spacing.xl,
        paddingBottom: spacing.lg,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        flex: 1,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: borderRadius.round,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: typography.sizes.h1,
        fontWeight: typography.weights.bold,
    },
    subtitle: {
        fontSize: typography.sizes.caption,
        marginTop: 2,
    },
    closeButton: {
        padding: spacing.xs,
    },
    content: {
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing.xl,
    },
    description: {
        fontSize: typography.sizes.body,
        lineHeight: typography.sizes.body * typography.lineHeights.relaxed,
        marginBottom: spacing.xl,
    },
    section: {
        marginBottom: spacing.xxl,
    },
    sectionTitle: {
        fontSize: typography.sizes.h3,
        fontWeight: typography.weights.bold,
        marginBottom: spacing.md,
    },
    featureGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
    featureChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.md,
    },
    featureText: {
        fontSize: typography.sizes.caption,
    },
    techGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    techCard: {
        flex: 1,
        minWidth: 100,
        alignItems: 'center',
        padding: spacing.lg,
        borderRadius: borderRadius.md,
    },
    techText: {
        fontSize: typography.sizes.small,
        fontWeight: typography.weights.medium,
        marginTop: spacing.sm,
        textAlign: 'center',
    },
    creditCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        padding: spacing.lg,
        borderRadius: borderRadius.md,
    },
    avatarCircle: {
        width: 48,
        height: 48,
        borderRadius: borderRadius.round,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        fontSize: typography.sizes.h3,
        fontWeight: typography.weights.bold,
    },
    creditInfo: {
        flex: 1,
    },
    creditName: {
        fontSize: typography.sizes.body,
        fontWeight: typography.weights.semibold,
    },
    creditEmail: {
        fontSize: typography.sizes.caption,
        marginTop: 2,
    },
    footer: {
        alignItems: 'center',
        paddingTop: spacing.lg,
        borderTopWidth: 1,
        borderTopColor: 'rgba(128, 128, 128, 0.2)',
    },
    footerText: {
        fontSize: typography.sizes.caption,
        marginBottom: spacing.xs,
    },
    version: {
        fontSize: typography.sizes.small,
    },
});
