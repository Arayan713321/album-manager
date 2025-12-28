import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AboutModal } from "../../components/AboutModal";
import { AlbumCard } from "../../components/AlbumCard";
import { AlbumInsights } from "../../components/AlbumInsights";
import { EmptyState } from "../../components/EmptyState";
import { PinnedSection } from "../../components/PinnedSection";
import { SearchBar } from "../../components/SearchBar";
import { SortControls, SortOption, ViewMode, loadSortPreference, loadViewPreference } from "../../components/SortControls";
import { ThemeToggle } from "../../components/ThemeToggle";
import { borderRadius, shadows, spacing, typography } from "../../constants/musicTheme";
import { useTheme } from "../../contexts/ThemeContext";
import { setSearchQuery } from "../../redux/albumSlice";
import { RootState } from "../../redux/store";
import { useFadeInUp, useFadeInWithDelay, useScaleFadeIn } from "../../utils/animations";

export default function Home() {
  const { theme } = useTheme();
  const [fabHovered, setFabHovered] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('year-desc');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showAbout, setShowAbout] = useState(false);
  const [numColumns, setNumColumns] = useState(1);

  const albums = useSelector((state: RootState) => state.albums.list);
  const searchQuery = useSelector((state: RootState) => state.albums.searchQuery);
  const pinnedIds = useSelector((state: RootState) => state.albums.pinnedIds);
  const dispatch = useDispatch();
  const router = useRouter();

  // Page entrance animation
  const { opacity: pageOpacity, translateY: pageTranslateY } = useFadeInUp();

  // Hero section animations
  const heroOpacity = useFadeInWithDelay(0, 600);
  const subtitleOpacity = useFadeInWithDelay(300, 600);
  const { opacity: searchOpacity, scale: searchScale } = useScaleFadeIn(600, 600);

  // Load preferences
  useEffect(() => {
    loadSortPreference().then(setSortBy);
    loadViewPreference().then(setViewMode);
  }, []);

  // Update columns based on view mode and screen size
  useEffect(() => {
    const updateLayout = () => {
      const width = Dimensions.get('window').width;
      if (viewMode === 'grid') {
        if (width > 1024) {
          setNumColumns(3);
        } else if (width > 768) {
          setNumColumns(2);
        } else {
          setNumColumns(2);
        }
      } else {
        setNumColumns(1);
      }
    };

    updateLayout();
    const subscription = Dimensions.addEventListener('change', updateLayout);
    return () => subscription?.remove();
  }, [viewMode]);

  // Filter and sort albums
  const processedAlbums = useMemo(() => {
    // Filter out pinned albums and apply search
    let filtered = albums.filter(album => !pinnedIds.includes(album.id));

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (album) =>
          album.title.toLowerCase().includes(query) ||
          album.singers.some((singer) => singer.toLowerCase().includes(query))
      );
    }

    // Sort
    switch (sortBy) {
      case 'year-asc':
        return [...filtered].sort((a, b) => a.year - b.year);
      case 'year-desc':
        return [...filtered].sort((a, b) => b.year - a.year);
      case 'title-asc':
        return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
      case 'title-desc':
        return [...filtered].sort((a, b) => b.title.localeCompare(a.title));
      default:
        return filtered;
    }
  }, [albums, searchQuery, sortBy, pinnedIds]);

  const handleSearchChange = (text: string) => {
    dispatch(setSearchQuery(text));
  };

  const handleAlbumPress = (albumId: string) => {
    router.push(`/modal?albumId=${albumId}`);
  };

  const renderEmptyState = () => {
    if (albums.length === 0) {
      return <EmptyState type="no-albums" />;
    }
    if (processedAlbums.length === 0) {
      return <EmptyState type="no-results" searchQuery={searchQuery} />;
    }
    return null;
  };

  const renderAlbumItem = ({ item, index }: { item: any; index: number }) => (
    <View style={viewMode === 'grid' ? styles.gridItem : styles.listItem}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => handleAlbumPress(item.id)}
        style={styles.cardTouchable}
      >
        <AlbumCard
          id={item.id}
          title={item.title}
          year={item.year}
          singers={item.singers}
          imageUrl={item.imageUrl}
          index={index}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Animated.View
        style={[
          styles.contentWrapper,
          {
            opacity: pageOpacity,
            transform: [{ translateY: pageTranslateY }],
          },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Animated.View style={[styles.headerLeft, { opacity: heroOpacity }]}>
            <Text style={[styles.heading, { color: theme.textPrimary }]}>Your Sound. Your Collection.</Text>
            <Animated.Text style={[styles.subheading, { color: theme.textSecondary, opacity: subtitleOpacity }]}>
              {albums.length} {albums.length === 1 ? 'album' : 'albums'} curated by you
            </Animated.Text>
          </Animated.View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              onPress={() => setShowAbout(true)}
              style={styles.infoButton}
              accessibilityLabel="About this app"
            >
              <Ionicons name="information-circle-outline" size={24} color={theme.textSecondary} />
            </TouchableOpacity>
            <ThemeToggle />
          </View>
        </View>

        {/* Insights */}
        {albums.length > 0 && <AlbumInsights albums={albums} />}

        {/* Search */}
        <Animated.View style={{ opacity: searchOpacity, transform: [{ scale: searchScale }] }}>
          <SearchBar
            value={searchQuery}
            onChangeText={handleSearchChange}
            placeholder="Search by title or artist..."
          />
        </Animated.View>

        {/* Sort Controls */}
        {processedAlbums.length > 0 && (
          <SortControls
            sortBy={sortBy}
            viewMode={viewMode}
            onSortChange={setSortBy}
            onViewModeChange={setViewMode}
          />
        )}

        {/* Pinned Albums Section */}
        <PinnedSection onAlbumPress={handleAlbumPress} />

        {/* Album List/Grid */}
        <FlatList
          key={`${viewMode} -${numColumns} `}
          data={processedAlbums}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          contentContainerStyle={[
            styles.list,
            processedAlbums.length === 0 && styles.emptyList,
          ]}
          columnWrapperStyle={numColumns > 1 ? styles.row : undefined}
          renderItem={renderAlbumItem}
          ListEmptyComponent={renderEmptyState()}
        />

        {/* FAB */}
        <TouchableOpacity
          style={[styles.fab, { backgroundColor: theme.primary }]}
          onPress={() => router.push("/create")}
          onMouseEnter={() => setFabHovered(true)}
          onMouseLeave={() => setFabHovered(false)}
        >
          <Text style={[styles.fabText, { color: theme.textPrimary }]}>+</Text>
          {fabHovered && Platform.OS === 'web' && (
            <View style={[styles.fabTooltip, { backgroundColor: theme.surfaceElevated }]}>
              <Text style={[styles.fabTooltipText, { color: theme.textPrimary }]}>
                Add Album
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>

      {/* About Modal */}
      <AboutModal visible={showAbout} onClose={() => setShowAbout(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  contentWrapper: {
    flex: 1,
    width: '100%',
    ...Platform.select({
      web: {
        maxWidth: 1200,
      },
    }),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.md,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  infoButton: {
    padding: spacing.xs,
  },
  heading: {
    fontSize: typography.sizes.h1,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.xs,
  },
  subheading: {
    fontSize: typography.sizes.caption,
  },
  list: {
    paddingBottom: 100,
  },
  emptyList: {
    flex: 1,
  },
  row: {
    justifyContent: 'flex-start',
  },
  listItem: {
    width: '100%',
  },
  gridItem: {
    flex: 1,
    maxWidth: '50%',
    paddingHorizontal: spacing.xs, // Add some padding for grid items
    marginBottom: spacing.md, // Add some vertical spacing
  },
  cardTouchable: {
    width: '100%',
  },
  fab: {
    position: "absolute",
    right: spacing.xl,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    ...shadows.fab,
  },
  fabText: {
    fontSize: 28,
    fontWeight: typography.weights.bold,
    lineHeight: 32,
  },
  fabTooltip: {
    position: 'absolute',
    bottom: '100%',
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    ...Platform.select({
      web: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
        whiteSpace: 'nowrap',
      },
    }),
  },
  fabTooltipText: {
    fontSize: typography.sizes.small,
    fontWeight: typography.weights.medium,
  },
});
