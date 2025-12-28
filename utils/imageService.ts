// iTunes Search API service for fetching album cover images

const ITUNES_API_BASE = 'https://itunes.apple.com/search';

interface iTunesResult {
    artworkUrl100?: string;
    artworkUrl60?: string;
    collectionName?: string;
}

interface iTunesResponse {
    resultCount: number;
    results: iTunesResult[];
}

// Cache to avoid repeated API calls
const imageCache = new Map<string, string>();

/**
 * Fetch album cover image URL from iTunes API
 * @param albumTitle - Album title
 * @param artistName - Artist/singer name (optional)
 * @returns Promise<string> - Image URL or placeholder
 */
export async function fetchAlbumCover(
    albumTitle: string,
    artistName?: string
): Promise<string> {
    const cacheKey = `${albumTitle}-${artistName || ''}`;

    // Check cache first
    if (imageCache.has(cacheKey)) {
        return imageCache.get(cacheKey)!;
    }

    try {
        // Build search query
        const searchTerm = artistName
            ? `${albumTitle} ${artistName}`
            : albumTitle;

        const url = `${ITUNES_API_BASE}?term=${encodeURIComponent(searchTerm)}&entity=album&limit=1`;

        const response = await fetch(url);
        const data: iTunesResponse = await response.json();

        if (data.resultCount > 0 && data.results[0]?.artworkUrl100) {
            // Get high-res version (replace 100x100 with 600x600)
            const imageUrl = data.results[0].artworkUrl100.replace('100x100', '600x600');
            imageCache.set(cacheKey, imageUrl);
            return imageUrl;
        }

        // If no results, try without artist
        if (artistName) {
            return fetchAlbumCover(albumTitle);
        }

        // Return placeholder if no results
        return getPlaceholderImage();
    } catch (error) {
        console.warn('Failed to fetch album cover:', error);
        return getPlaceholderImage();
    }
}

/**
 * Get placeholder image for albums without covers
 */
export function getPlaceholderImage(): string {
    // Using a music-themed placeholder from Unsplash
    return 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=600&fit=crop';
}

/**
 * Preload image to check if it's valid
 */
export function preloadImage(uri: string): Promise<boolean> {
    return new Promise((resolve) => {
        if (typeof Image !== 'undefined') {
            // Web environment
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = uri;
        } else {
            // React Native environment - assume valid
            resolve(true);
        }
    });
}

/**
 * Clear the image cache
 */
export function clearImageCache(): void {
    imageCache.clear();
}
