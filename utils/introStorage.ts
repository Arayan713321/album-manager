import AsyncStorage from '@react-native-async-storage/async-storage';

const INTRO_SEEN_KEY = '@album_manager_intro_seen';

/**
 * Check if user has seen the intro sequence
 */
export async function hasSeenIntro(): Promise<boolean> {
    try {
        const value = await AsyncStorage.getItem(INTRO_SEEN_KEY);
        return value === 'true';
    } catch (error) {
        console.error('Error checking intro status:', error);
        return false;
    }
}

/**
 * Mark intro as seen
 */
export async function markIntroAsSeen(): Promise<void> {
    try {
        await AsyncStorage.setItem(INTRO_SEEN_KEY, 'true');
    } catch (error) {
        console.error('Error marking intro as seen:', error);
    }
}

/**
 * Reset intro flag (for testing)
 */
export async function resetIntro(): Promise<void> {
    try {
        await AsyncStorage.removeItem(INTRO_SEEN_KEY);
    } catch (error) {
        console.error('Error resetting intro:', error);
    }
}
