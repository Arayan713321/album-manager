# 🎵 Album Manager

A modern, feature-rich album management application built with **Expo**, **React Native**, and **Redux Toolkit**. Features a stunning cinematic intro, premium animations, and comprehensive music library management.

![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android%20%7C%20Web-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.73-61dafb)
![Expo](https://img.shields.io/badge/Expo-50-000020)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6)

---

## ✨ Features

### 🎬 Premium Experience
- **Cinematic Intro Sequence** - 2.6s animated splash screen on every refresh
- **Premium Hero Animations** - Staggered entrance with "Your Sound. Your Collection."
- **Micro-Interactions** - Hover elevation (web) and press feedback (mobile)
- **60fps Performance** - Native driver animations throughout
- **Reduced Motion Support** - Accessibility-friendly

### 📀 Core Functionality
- **Album Management** - Create, view, edit, and delete albums
- **Search & Filter** - Real-time search by title or artist
- **Multiple Sort Options** - Sort by year or title (ascending/descending)
- **View Modes** - Toggle between grid and list layouts
- **Album Insights** - Dashboard showing total albums, artists, and statistics

### 🎨 Personalization
- **Favorite Albums** ❤️ - Mark albums as favorites with visual distinction
- **Pinned Albums** 📌 - Pin up to 3 albums (strict limit)
- **Dedicated Pinned Section** - Appears at top of home screen
- **Local Persistence** - Favorites and pins saved across sessions

### 🎧 Streaming Integration
- **6 Streaming Platforms** - Quick access to music services
  - Spotify
  - Apple Music
  - YouTube
  - YouTube Music
  - JioSaavn
  - Gaana
- **Deep Links** - Opens native apps when available
- **Web Fallbacks** - Works on all platforms

### 🖼️ Visual Features
- **Album Cover Images** - Automatic fetching via Last.fm API
- **Skeleton Loaders** - Smooth loading states
- **Light/Dark Theme** - System-aware with manual toggle
- **Responsive Design** - Optimized for mobile and web
- **Empty States** - Contextual messages and helpful actions

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **npm** or **yarn**
- **Expo CLI** (optional, will be installed automatically)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd album-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on your platform**
   - Press `w` for web
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

---

## 📱 Platform Support

| Platform | Status | Notes |
|----------|--------|-------|
| **Web** | ✅ Full Support | Hover effects, responsive layout |
| **iOS** | ✅ Full Support | Native animations, deep links |
| **Android** | ✅ Full Support | Native animations, deep links |

---

## 🛠️ Tech Stack

### Core
- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform and tooling
- **Expo Router** - File-based routing system
- **TypeScript** - Type safety and better DX

### State Management
- **Redux Toolkit** - Global state management
- **React Redux** - React bindings for Redux
- **AsyncStorage** - Local data persistence

### UI & Animation
- **React Native Animated API** - Performant animations
- **Expo Vector Icons** - Comprehensive icon library
- **Custom Theme System** - Centralized design tokens

### APIs & Services
- **Last.fm API** - Album cover image fetching
- **Deep Links** - Streaming platform integration
- **No Authentication Required** - Fully client-side

---

## 📂 Project Structure

```
album-manager/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Home screen with animations
│   │   └── create.tsx         # Create album screen
│   ├── modal.tsx              # Album detail modal
│   └── _layout.tsx            # Root layout with intro sequence
├── components/
│   ├── AlbumCard.tsx          # Card with hover/press animations
│   ├── AlbumInsights.tsx      # Statistics dashboard
│   ├── EmptyState.tsx         # Empty state messages
│   ├── IntroSequence.tsx      # Cinematic intro animation
│   ├── PinnedSection.tsx      # Pinned albums display
│   ├── SearchBar.tsx          # Search input component
│   ├── SortControls.tsx       # Sort & view controls
│   ├── AboutModal.tsx         # About dialog
│   ├── ThemeToggle.tsx        # Theme switcher
│   └── SkeletonLoader.tsx     # Loading states
├── redux/
│   ├── store.ts               # Redux store configuration
│   └── albumSlice.ts          # Albums state & actions
├── utils/
│   ├── animations.ts          # Animation utilities & hooks
│   ├── persistence.ts         # Local storage helpers
│   ├── introStorage.ts        # Intro flag management
│   ├── streamingLinks.ts      # Platform URL generation
│   └── imageService.ts        # Cover image fetching
├── constants/
│   └── musicTheme.ts          # Design tokens & theme
└── contexts/
    └── ThemeContext.tsx       # Theme provider
```

---

## 🎨 Animation System

### Intro Sequence (2.6s)
```
Stage 1 (0-400ms):     Dark screen fade-in
Stage 2 (400-1200ms):  Logo scale + fade (centered)
Stage 3 (1200-1500ms): Pause for impact
Stage 4 (1500-2000ms): Slide up and fade out
Stage 5 (2000-2600ms): App content fades in
```

### Hero Animations
```
Caption:  0-600ms    (fade + slide)
Subtitle: 300-900ms  (fade with 300ms delay)
Search:   600-1200ms (scale + fade with 600ms delay)
```

### Content Animations
- **Album Cards**: 500ms spring with 50ms stagger (max 500ms)
- **Pinned Section**: 600ms grouped animation (400ms delay)
- **Hover/Press**: 200ms spring feedback

---

## 🎯 Key Features Explained

### 1. Cinematic Intro
The app features a premium intro sequence that plays on every refresh:
- Elegant 5-stage animation
- Professional branding moment
- Smooth transition to main app
- Reduced motion support

### 2. Personalization System
**Favorites:**
- Mark unlimited albums as favorites
- Heart icon on cards and detail modal
- Visual distinction with color
- Persisted locally

**Pinned Albums (Max 3):**
- Pin up to 3 albums for quick access
- Dedicated section at top of home
- Shows count (e.g., "2/3")
- Alert when limit reached
- Filtered from main list

### 3. Streaming Platform Integration
Quick access to 6 major streaming platforms:
- Opens native app if installed (mobile)
- Falls back to web version
- No API keys required
- Search by album + artist

### 4. Album Cover Images
- Automatic fetching from Last.fm API
- Fallback placeholder images
- Skeleton loading states
- Cached for performance

### 5. Theme System
- Light and dark modes
- System-aware defaults
- Smooth transitions
- Persistent preference
- Consistent color palette

---

## 🎮 Usage Guide

### Adding an Album
1. Tap the **+** FAB button (bottom-right)
2. Fill in album details (title, year, artists)
3. Tap **Add Album**
4. Album appears in your library

### Searching Albums
- Type in the search bar at the top
- Searches by title or artist name
- Results update in real-time

### Sorting Albums
1. Tap the sort icon in controls
2. Choose sort option:
   - Year (Newest/Oldest)
   - Title (A-Z/Z-A)
3. View updates automatically

### Pinning Albums
1. Tap the bookmark icon on any album card
2. Album moves to "Pinned Albums" section
3. Maximum 3 albums can be pinned
4. Tap again to unpin

### Favoriting Albums
1. Tap the heart icon on any album card
2. Icon turns red when favorited
3. Tap again to unfavorite

### Viewing Album Details
1. Tap any album card
2. View full details in modal
3. Access streaming platforms
4. Toggle favorite/pin status

---

## 🔧 Configuration

### Theme Customization
Edit `constants/musicTheme.ts` to customize colors, spacing, and typography:

```typescript
export const musicTheme = {
  primary: '#FF6B6B',      // Accent color
  background: '#0A0A0A',   // Dark background
  surface: '#1A1A1A',      // Card background
  // ... more colors
};
```

### Animation Timing
Edit `utils/animations.ts` to adjust animation durations:

```typescript
export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 600,
  card: 400,
};
```

### Intro Behavior
To make intro play only once (instead of every refresh):

In `app/_layout.tsx`, uncomment these lines:
```typescript
useEffect(() => {
  hasSeenIntro().then((seen) => {
    setSkipIntro(seen);
  });
}, []);

await markIntroAsSeen();
```

---

## 🚢 Deployment

### Web Deployment

1. **Build for production**
   ```bash
   npx expo export:web
   ```

2. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Or deploy to Netlify**
   - Drag `web-build` folder to Netlify
   - Or use Netlify CLI

### Mobile Deployment

1. **Build for iOS**
   ```bash
   eas build --platform ios
   ```

2. **Build for Android**
   ```bash
   eas build --platform android
   ```

---

## 📊 Performance

- **60fps animations** - Native driver throughout
- **Optimized re-renders** - Memoization and selectors
- **Lazy loading** - Images loaded on demand
- **Efficient state** - Redux Toolkit with normalized data
- **Small bundle** - No heavy dependencies

---

## ♿ Accessibility

- **Reduced Motion** - Respects system preferences
- **Semantic HTML** - Proper web semantics
- **Keyboard Navigation** - Full keyboard support on web
- **Screen Reader Labels** - All interactive elements labeled
- **Color Contrast** - WCAG AA compliant

---

## 🐛 Known Issues

- None currently! 🎉

---

## 🗺️ Roadmap

Potential future enhancements:
- [ ] Export/Import library data
- [ ] Advanced filtering options
- [ ] Album ratings and reviews
- [ ] Playlist creation
- [ ] Social sharing
- [ ] Cloud sync

---

## 🤝 Contributing

This is a portfolio project, but suggestions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

**Arayan Kumar Shaw**
- Email: arayan713321@gmail.com
- Portfolio: [Your Portfolio URL]
- GitHub: [Your GitHub URL]

---

## 🙏 Acknowledgments

- **Last.fm API** - Album cover images
- **Expo Team** - Amazing development platform
- **React Native Community** - Excellent ecosystem
- **Redux Toolkit** - Simplified state management

---

## 📸 Screenshots

### Home Screen
![Home Screen](screenshots/home.png)

### Album Detail
![Album Detail](screenshots/detail.png)

### Pinned Albums
![Pinned Albums](screenshots/pinned.png)

### Dark Mode
![Dark Mode](screenshots/dark.png)

---

## 🎓 Learning Resources

Built with knowledge from:
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Navigation](https://reactnavigation.org/)

---

## 💡 Tips

- **First Launch**: The intro plays on every refresh - perfect for demos!
- **Performance**: Animations use native driver for 60fps
- **Customization**: Easy to modify theme in `musicTheme.ts`
- **Testing**: Use web version for quick iteration
- **Mobile**: Test on real device for best experience

---

<div align="center">

**Made with ❤️ and ☕**

⭐ Star this repo if you found it helpful!

</div>
