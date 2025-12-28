import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import albumsData from "../data/albums.json";
import { saveFavorites, savePins } from "../utils/persistence";

export type Album = {
    id: string;
    title: string;
    year: number;
    singers: string[];
    imageUrl?: string;
    isFavorite?: boolean;
    isPinned?: boolean;
};

type AlbumState = {
    list: Album[];
    searchQuery: string;
    favoriteIds: string[];
    pinnedIds: string[];
};

const initialState: AlbumState = {
    list: albumsData as Album[],
    searchQuery: "",
    favoriteIds: [],
    pinnedIds: [],
};

const albumSlice = createSlice({
    name: "albums",
    initialState,
    reducers: {
        addAlbum: (state, action: PayloadAction<Album>) => {
            state.list.push(action.payload);
        },
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
        },
        toggleFavorite: (state, action: PayloadAction<string>) => {
            const albumId = action.payload;
            const index = state.favoriteIds.indexOf(albumId);

            if (index > -1) {
                // Remove from favorites
                state.favoriteIds.splice(index, 1);
            } else {
                // Add to favorites
                state.favoriteIds.push(albumId);
            }

            // Persist to storage
            saveFavorites(state.favoriteIds);
        },
        togglePin: (state, action: PayloadAction<string>) => {
            const albumId = action.payload;
            const index = state.pinnedIds.indexOf(albumId);

            if (index > -1) {
                // Unpin
                state.pinnedIds.splice(index, 1);
            } else {
                // Check pin limit (max 3)
                if (state.pinnedIds.length >= 3) {
                    // Don't add, limit reached
                    // The UI will handle showing a message
                    return;
                }
                // Pin
                state.pinnedIds.push(albumId);
            }

            // Persist to storage
            savePins(state.pinnedIds);
        },
        loadPersistedData: (state, action: PayloadAction<{ favorites: string[]; pins: string[] }>) => {
            state.favoriteIds = action.payload.favorites;
            state.pinnedIds = action.payload.pins;
        },
    },
});

export const { addAlbum, setSearchQuery, toggleFavorite, togglePin, loadPersistedData } = albumSlice.actions;

// Selectors
export const selectFavoriteAlbums = (state: { albums: AlbumState }) =>
    state.albums.list.filter(album => state.albums.favoriteIds.includes(album.id));

export const selectPinnedAlbums = (state: { albums: AlbumState }) =>
    state.albums.list.filter(album => state.albums.pinnedIds.includes(album.id));

export const selectIsFavorite = (albumId: string) => (state: { albums: AlbumState }) =>
    state.albums.favoriteIds.includes(albumId);

export const selectIsPinned = (albumId: string) => (state: { albums: AlbumState }) =>
    state.albums.pinnedIds.includes(albumId);

export const selectPinCount = (state: { albums: AlbumState }) =>
    state.albums.pinnedIds.length;

export default albumSlice.reducer;
