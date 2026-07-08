import React, { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NecessLogo } from '@/components/NecessLogo';
import { router } from 'expo-router';

const SURFACE = '#F4F8F4';
const LOGO_COLOR = '#5F7161';

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.88);
  const screenOpacity = useSharedValue(1);

  function navigateToApp() {
    router.replace('/(tabs)');
  }

  useEffect(() => {
    // Fade + scale in
    opacity.value = withTiming(1, {
      duration: 900,
      easing: Easing.out(Easing.cubic),
    });
    scale.value = withTiming(1, {
      duration: 900,
      easing: Easing.out(Easing.cubic),
    });

    // Hold, then fade out the whole screen and navigate
    screenOpacity.value = withDelay(
      1800,
      withTiming(
        0,
        { duration: 500, easing: Easing.in(Easing.cubic) },
        (finished) => {
          if (finished) {
            runOnJS(navigateToApp)();
          }
        }
      )
    );
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const screenStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));

  // On web, add top inset from safe area (status bar) and 34px bottom
  const webTopPadding = Platform.OS === 'web' ? Math.max(insets.top, 67) : 0;
  const webBottomPadding = Platform.OS === 'web' ? 34 : 0;

  return (
    <Animated.View
      style={[
        styles.container,
        screenStyle,
        {
          paddingTop: webTopPadding,
          paddingBottom: webBottomPadding,
        },
      ]}
    >
      <View style={styles.centerArea}>
        <Animated.View style={logoStyle}>
          <NecessLogo width={220} height={170} color={LOGO_COLOR} />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SURFACE,
  },
  centerArea: {
    flex: 1,
    alignItems: 'center',
    // Logo sits at ~40% from top — slightly above center for visual elegance
    justifyContent: 'center',
    paddingBottom: '20%',
  },
});
