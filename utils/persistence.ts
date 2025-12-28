/**
 * Persistence Utility
 * 
 * Handles local storage for favorites and pinned albums.
 * Uses AsyncStorage on mobile, localStorage on web.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const FAVORITES_KEY = '@album_manager_favorites';
const PINS_KEY = '@album_manager_pins';

/**
 * Save favorite album IDs
 */
export async function saveFavorites(albumIds: string[]): Promise<void> {
    try {
        const data = JSON.stringify(albumIds);
        if (Platform.OS === 'web') {
            localStorage.setItem(FAVORITES_KEY, data);
        } else {
            await AsyncStorage.setItem(FAVORITES_KEY, data);
        }
    } catch (error) {
        console.error('Failed to save favorites:', error);
    }
}

/**
 * Load favorite album IDs
 */
export async function loadFavorites(): Promise<string[]> {
    try {
        let data: string | null;
        if (Platform.OS === 'web') {
            data = localStorage.getItem(FAVORITES_KEY);
        } else {
            data = await AsyncStorage.getItem(FAVORITES_KEY);
        }
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to load favorites:', error);
        return [];
    }
}

/**
 * Save pinned album IDs
 */
export async function savePins(albumIds: string[]): Promise<void> {
    try {
        const data = JSON.stringify(albumIds);
        if (Platform.OS === 'web') {
            localStorage.setItem(PINS_KEY, data);
        } else {
            await AsyncStorage.setItem(PINS_KEY, data);
        }
    } catch (error) {
        console.error('Failed to save pins:', error);
    }
}

/**
 * Load pinned album IDs
 */
export async function loadPins(): Promise<string[]> {
    try {
        let data: string | null;
        if (Platform.OS === 'web') {
            data = localStorage.getItem(PINS_KEY);
        } else {
            data = await AsyncStorage.getItem(PINS_KEY);
        }
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to load pins:', error);
        return [];
    }
}
