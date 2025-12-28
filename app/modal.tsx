import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { borderRadius, musicTheme, spacing, typography } from '../constants/musicTheme';
import { selectIsFavorite, selectIsPinned, selectPinCount, toggleFavorite, togglePin } from '../redux/albumSlice';
import { RootState } from '../redux/store';
import { fetchAlbumCover, getPlaceholderImage } from '../utils/imageService';
import { getStreamingLinks, openStreamingLink } from '../utils/streamingLinks';

export default function AlbumDetailModal() {
  const { albumId } = useLocalSearchParams<{ albumId: string }>();
  const router = useRouter();
  const dispatch = useDispatch();
  const album = useSelector((state: RootState) =>
    state.albums.list.find((a) => a.id === albumId)
  );
  const isFavorite = useSelector(selectIsFavorite(albumId || ''));
  const isPinned = useSelector(selectIsPinned(albumId || ''));
  const pinCount = useSelector(selectPinCount);

  const [coverImage, setCoverImage] = useState<string>(album?.imageUrl || getPlaceholderImage());

  useEffect(() => {
    if (album && !album.imageUrl) {
      const primaryArtist = album.singers[0];
      fetchAlbumCover(album.title, primaryArtist).then((url) => {
        setCoverImage(url);
      });
    }
  }, [album]);

  if (!album) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Album not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: coverImage }}
          style={styles.coverImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.infoContainer}>
        {/* Action Buttons Row */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.actionButton, isFavorite && styles.actionButtonActive]}
            onPress={() => {
              if (albumId) dispatch(toggleFavorite(albumId));
            }}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={24}
              color={isFavorite ? "#FF6B6B" : musicTheme.textSecondary}
            />
            <Text style={[styles.actionButtonText, { color: musicTheme.textSecondary }]}>
              {isFavorite ? 'Favorited' : 'Favorite'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, isPinned && styles.actionButtonActive]}
            onPress={() => {
              if (!albumId) return;
              if (!isPinned && pinCount >= 3) {
                Alert.alert(
                  'Pin Limit Reached',
                  'You can only pin up to 3 albums. Please unpin an album first.',
                  [{ text: 'OK' }]
                );
                return;
              }
              dispatch(togglePin(albumId));
            }}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isPinned ? "bookmark" : "bookmark-outline"}
              size={24}
              color={isPinned ? musicTheme.primary : musicTheme.textSecondary}
            />
            <Text style={[styles.actionButtonText, { color: musicTheme.textSecondary }]}>
              {isPinned ? 'Pinned' : 'Pin'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{album.title}</Text>
        <Text style={styles.year}>{album.year}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Artists</Text>
          {album.singers.map((singer, index) => (
            <Text key={index} style={styles.artist}>
              {singer}
            </Text>
          ))}
        </View>

        {/* Streaming Platform Links */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Explore on Streaming Platforms</Text>
          <Text style={styles.sectionHint}>Discover this album on your favorite platform</Text>

          <View style={styles.platformButtons}>
            <TouchableOpacity
              style={[styles.platformButton, styles.spotifyButton]}
              onPress={() => {
                const links = getStreamingLinks(album.title, album.singers[0]);
                openStreamingLink(links.spotify, 'Spotify');
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="musical-notes" size={20} color="#1DB954" />
              <Text style={styles.platformButtonText}>Spotify</Text>
              <Ionicons name="open-outline" size={16} color={musicTheme.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.platformButton, styles.appleMusicButton]}
              onPress={() => {
                const links = getStreamingLinks(album.title, album.singers[0]);
                openStreamingLink(links.appleMusic, 'Apple Music');
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="musical-note" size={20} color="#FA243C" />
              <Text style={styles.platformButtonText}>Apple Music</Text>
              <Ionicons name="open-outline" size={16} color={musicTheme.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.platformButton, styles.youtubeButton]}
              onPress={() => {
                const links = getStreamingLinks(album.title, album.singers[0]);
                openStreamingLink(links.youtube, 'YouTube');
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="play-circle" size={20} color="#FF0000" />
              <Text style={styles.platformButtonText}>YouTube</Text>
              <Ionicons name="open-outline" size={16} color={musicTheme.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.platformButton, styles.youtubeMusicButton]}
              onPress={() => {
                const links = getStreamingLinks(album.title, album.singers[0]);
                openStreamingLink(links.youtubeMusic, 'YouTube Music');
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="play" size={20} color="#FF0000" />
              <Text style={styles.platformButtonText}>YouTube Music</Text>
              <Ionicons name="open-outline" size={16} color={musicTheme.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.platformButton, styles.jiosaavnButton]}
              onPress={() => {
                const links = getStreamingLinks(album.title, album.singers[0]);
                openStreamingLink(links.jiosaavn, 'JioSaavn');
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="headset" size={20} color="#2BC5B4" />
              <Text style={styles.platformButtonText}>JioSaavn</Text>
              <Ionicons name="open-outline" size={16} color={musicTheme.textSecondary} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.platformButton, styles.gaanaButton]}
              onPress={() => {
                const links = getStreamingLinks(album.title, album.singers[0]);
                openStreamingLink(links.gaana, 'Gaana');
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="disc" size={20} color="#E8443C" />
              <Text style={styles.platformButtonText}>Gaana</Text>
              <Ionicons name="open-outline" size={16} color={musicTheme.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: musicTheme.background,
  },
  content: {
    alignItems: 'center',
    paddingBottom: spacing.xxxl,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    maxWidth: 400,
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
    ...Platform.select({
      web: {
        alignSelf: 'center',
      },
    }),
  },
  coverImage: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.lg,
  },
  infoContainer: {
    width: '100%',
    paddingHorizontal: spacing.xl,
    maxWidth: 600,
  },
  title: {
    fontSize: typography.sizes.display,
    fontWeight: typography.weights.bold,
    color: musicTheme.textPrimary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  year: {
    fontSize: typography.sizes.h3,
    color: musicTheme.textSecondary,
    marginBottom: spacing.xxl,
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    fontSize: typography.sizes.small,
    fontWeight: typography.weights.semibold,
    color: musicTheme.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.md,
  },
  artist: {
    fontSize: typography.sizes.body,
    color: musicTheme.textPrimary,
    marginBottom: spacing.sm,
  },
  closeButton: {
    marginTop: spacing.xxl,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xxxl,
    backgroundColor: musicTheme.primary,
    borderRadius: borderRadius.md,
  },
  closeButtonText: {
    color: musicTheme.textPrimary,
    fontSize: typography.sizes.body,
    fontWeight: typography.weights.semibold,
  },
  errorText: {
    fontSize: typography.sizes.body,
    color: musicTheme.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xxxl,
  },
  sectionHint: {
    fontSize: typography.sizes.small,
    color: musicTheme.textTertiary,
    marginBottom: spacing.md,
  },
  platformButtons: {
    gap: spacing.sm,
  },
  platformButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    backgroundColor: musicTheme.surface,
    borderWidth: 1,
    borderColor: musicTheme.border,
  },
  spotifyButton: {},
  appleMusicButton: {},
  youtubeButton: {},
  youtubeMusicButton: {},
  jiosaavnButton: {},
  gaanaButton: {},
  platformButtonText: {
    flex: 1,
    fontSize: typography.sizes.body,
    color: musicTheme.textPrimary,
    fontWeight: typography.weights.medium,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: musicTheme.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: musicTheme.border,
  },
  actionButtonActive: {
    borderColor: musicTheme.primary,
    backgroundColor: `${musicTheme.primary}15`,
  },
  actionButtonText: {
    fontSize: typography.sizes.small,
    fontWeight: typography.weights.medium,
  },
});
