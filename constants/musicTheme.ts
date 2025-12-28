// Premium theme system with enhanced visual depth and polish

export const lightTheme = {
    // Backgrounds - Layered for depth
    background: '#FAFAFA',
    backgroundElevated: '#FFFFFF',
    surface: '#F5F5F5',
    surfaceElevated: '#EBEBEB',

    // Primary
    primary: '#1DB954',
    primaryDark: '#1AA34A',
    primaryLight: '#1ED760',

    // Text
    textPrimary: '#000000',
    textSecondary: '#666666',
    textTertiary: '#999999',
    textDisabled: '#CCCCCC',

    // Accents
    accent: '#E0E0E0',
    border: '#D0D0D0',
    divider: '#E5E5E5',

    // Overlays
    overlay: 'rgba(0, 0, 0, 0.1)',
    overlayHover: 'rgba(0, 0, 0, 0.05)',
    accentGlow: 'rgba(29, 185, 84, 0.1)',

    // Status
    error: '#D32F2F',
    success: '#1DB954',
    warning: '#F57C00',

    // Interactive states
    hover: 'rgba(0, 0, 0, 0.04)',
    pressed: 'rgba(0, 0, 0, 0.08)',
    focus: 'rgba(29, 185, 84, 0.2)',
};

export const darkTheme = {
    // Backgrounds - Layered for depth
    background: '#0A0A0A',
    backgroundElevated: '#121212',
    surface: '#1E1E1E',
    surfaceElevated: '#282828',

    // Primary
    primary: '#1DB954',
    primaryDark: '#1AA34A',
    primaryLight: '#1ED760',

    // Text
    textPrimary: '#FFFFFF',
    textSecondary: '#B3B3B3',
    textTertiary: '#6A6A6A',
    textDisabled: '#404040',

    // Accents
    accent: '#535353',
    border: '#2A2A2A',
    divider: '#1A1A1A',

    // Overlays
    overlay: 'rgba(0, 0, 0, 0.3)',
    overlayHover: 'rgba(0, 0, 0, 0.2)',
    accentGlow: 'rgba(29, 185, 84, 0.15)',

    // Status
    error: '#FF3B30',
    success: '#1DB954',
    warning: '#FF9500',

    // Interactive states
    hover: 'rgba(255, 255, 255, 0.08)',
    pressed: 'rgba(255, 255, 255, 0.12)',
    focus: 'rgba(29, 185, 84, 0.3)',
};

// Typography - Enhanced scale
export const typography = {
    sizes: {
        display: 32,
        h1: 24,
        h2: 20,
        h3: 18,
        body: 16,
        caption: 14,
        small: 12,
    },
    weights: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
    },
    lineHeights: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.75,
    },
};

// Spacing
export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
};

// Border Radius
export const borderRadius = {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    round: 9999,
};

// Enhanced shadow system with layering
export const shadows = {
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    cardHover: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 6,
    },
    fab: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    modal: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.4,
        shadowRadius: 24,
        elevation: 12,
    },
    small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 4,
    },
    large: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.16,
        shadowRadius: 16,
        elevation: 8,
    },
};

// Animation timing
export const transitions = {
    fast: 150,
    normal: 200,
    slow: 300,
    easing: 'ease-in-out' as const,
};

// Type for theme
export type Theme = typeof lightTheme;

// Legacy export for backward compatibility
export const musicTheme = darkTheme;
