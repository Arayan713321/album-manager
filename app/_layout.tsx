import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import 'react-native-reanimated';
import { Provider, useDispatch } from 'react-redux';
import { IntroSequence } from '../components/IntroSequence';
import { ThemeProvider, useTheme } from '../contexts/ThemeContext';
import { loadPersistedData } from '../redux/albumSlice';
import { store } from '../redux/store';
import { loadFavorites, loadPins } from '../utils/persistence';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootNavigator() {
  const { isDark } = useTheme();
  const dispatch = useDispatch();
  const [showIntro, setShowIntro] = useState(true);

  // Intro plays on every refresh - no check needed
  // If you want one-time behavior, uncomment the code below:
  /*
  useEffect(() => {
    hasSeenIntro().then((seen) => {
      setSkipIntro(seen);
    });
  }, []);
  */

  // Load persisted favorites and pins after intro
  const handleIntroComplete = async () => {
    setShowIntro(false);
    // Don't mark as seen - let it play every time
    // await markIntroAsSeen();

    // Load persisted data
    const [favorites, pins] = await Promise.all([
      loadFavorites(),
      loadPins(),
    ]);
    dispatch(loadPersistedData({ favorites, pins }));
  };

  return (
    <>
      {showIntro && (
        <IntroSequence onComplete={handleIntroComplete} skip={false} />
      )}
      <NavigationThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Album Details', headerShown: true }} />
        </Stack>
        <StatusBar style={isDark ? 'light' : 'dark'} />
      </NavigationThemeProvider>
    </>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <RootNavigator />
      </ThemeProvider>
    </Provider>
  );
}
