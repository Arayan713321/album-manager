import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme, Theme } from '../constants/musicTheme';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: Theme;
    themeMode: ThemeMode;
    isDark: boolean;
    toggleTheme: () => void;
    setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@album_manager_theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
    const systemColorScheme = useColorScheme();
    const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
    const [isLoading, setIsLoading] = useState(true);

    // Determine actual theme based on mode
    const getActualTheme = (mode: ThemeMode): 'light' | 'dark' => {
        if (mode === 'system') {
            return systemColorScheme === 'light' ? 'light' : 'dark';
        }
        return mode;
    };

    const actualTheme = getActualTheme(themeMode);
    const theme = actualTheme === 'light' ? lightTheme : darkTheme;
    const isDark = actualTheme === 'dark';

    // Load saved theme preference
    useEffect(() => {
        loadThemePreference();
    }, []);

    // Save theme preference when it changes
    useEffect(() => {
        if (!isLoading) {
            saveThemePreference(themeMode);
        }
    }, [themeMode, isLoading]);

    const loadThemePreference = async () => {
        try {
            const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
            if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system')) {
                setThemeModeState(savedTheme as ThemeMode);
            }
        } catch (error) {
            console.warn('Failed to load theme preference:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const saveThemePreference = async (mode: ThemeMode) => {
        try {
            await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
        } catch (error) {
            console.warn('Failed to save theme preference:', error);
        }
    };

    const toggleTheme = () => {
        // Simple toggle between light and dark (ignoring system for now)
        setThemeModeState(prev => {
            const current = getActualTheme(prev);
            return current === 'light' ? 'dark' : 'light';
        });
    };

    const setThemeMode = (mode: ThemeMode) => {
        setThemeModeState(mode);
    };

    if (isLoading) {
        return null; // Or a loading screen
    }

    return (
        <ThemeContext.Provider value={{ theme, themeMode, isDark, toggleTheme, setThemeMode }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
