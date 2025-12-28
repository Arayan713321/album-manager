/**
 * Streaming Platform Links Utility
 * 
 * Generates deep links and web URLs for popular streaming platforms.
 * Allows users to discover albums on multiple music streaming services.
 * 
 * NO API USAGE - Only deep links and web URLs.
 */

import { Linking, Platform } from 'react-native';

interface StreamingPlatformLinks {
    spotify: string;
    appleMusic: string;
    youtube: string;
    youtubeMusic: string;
    jiosaavn: string;
    gaana: string;
}

/**
 * Generate streaming platform URLs for an album
 */
export function getStreamingLinks(albumTitle: string, artistName: string): StreamingPlatformLinks {
    const query = encodeURIComponent(`${albumTitle} ${artistName}`);
    const simpleQuery = `${albumTitle} ${artistName}`.replace(/\s+/g, '+');

    return {
        // Spotify: Uses spotify:search: URI for app, web fallback
        spotify: Platform.OS === 'web'
            ? `https://open.spotify.com/search/${query}`
            : `spotify:search:${query}`,

        // Apple Music: Uses music:// URI for app, web fallback
        appleMusic: Platform.OS === 'web'
            ? `https://music.apple.com/search?term=${query}`
            : `music://search?term=${query}`,

        // YouTube: Web only (standard YouTube search)
        youtube: `https://www.youtube.com/results?search_query=${query}`,

        // YouTube Music: Web only (no reliable deep link)
        youtubeMusic: `https://music.youtube.com/search?q=${query}`,

        // JioSaavn: Web only (Indian music streaming)
        jiosaavn: `https://www.jiosaavn.com/search/${simpleQuery}`,

        // Gaana: Web only (Indian music streaming)
        gaana: `https://gaana.com/search/${simpleQuery}`,
    };
}

/**
 * Open a streaming platform link with fallback handling
 */
export async function openStreamingLink(url: string, platformName: string): Promise<void> {
    try {
        const canOpen = await Linking.canOpenURL(url);

        if (canOpen) {
            await Linking.openURL(url);
        } else {
            // Fallback to web version if app is not installed
            const webUrl = getWebFallback(url, platformName);
            await Linking.openURL(webUrl);
        }
    } catch (error) {
        console.error(`Failed to open ${platformName}:`, error);
        // Silently fail - don't disrupt user experience
    }
}

/**
 * Get web fallback URL if app deep link fails
 */
function getWebFallback(originalUrl: string, platformName: string): string {
    if (platformName === 'Spotify' && originalUrl.startsWith('spotify:')) {
        // Convert spotify:search:query to web URL
        const query = originalUrl.replace('spotify:search:', '');
        return `https://open.spotify.com/search/${query}`;
    }

    if (platformName === 'Apple Music' && originalUrl.startsWith('music://')) {
        // Convert music://search?term=query to web URL
        return originalUrl.replace('music://', 'https://music.apple.com/');
    }

    // Already a web URL
    return originalUrl;
}
