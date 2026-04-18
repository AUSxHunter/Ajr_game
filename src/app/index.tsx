import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { GlowText } from '@/components/ui/GlowText';
import { Colors } from '@/constants/colors';

const { width, height } = Dimensions.get('window');

function navigate() {
  router.replace('/home');
}

export default function SplashScreen() {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.7);
  const subtitleOpacity = useSharedValue(0);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  useEffect(() => {
    // Logo reveal
    opacity.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) });
    scale.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.back(1.2)) });

    // Subtitle fades in after logo
    subtitleOpacity.value = withDelay(600, withTiming(1, { duration: 500 }));

    // Fade out and navigate
    const timer = setTimeout(() => {
      opacity.value = withSequence(
        withDelay(800, withTiming(0, { duration: 500 }))
      );
      setTimeout(() => runOnJS(navigate)(), 1600);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, containerStyle]}>
        <GlowText
          style={styles.logoText}
          glowColor={Colors.gold}
          intensity="strong"
        >
          AJR
        </GlowText>
        <Animated.View style={subtitleStyle}>
          <GlowText style={styles.subtitleText} glowColor={Colors.emerald} intensity="soft">
            BLOCK & LEARN
          </GlowText>
        </Animated.View>
      </Animated.View>

      <Animated.View style={[styles.tagline, subtitleStyle]}>
        <GlowText style={styles.taglineText} glowColor={Colors.gold_dim} intensity="soft">
          Knowledge is Power
        </GlowText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg_deep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoText: {
    fontSize: 72,
    letterSpacing: 12,
    color: Colors.gold,
  },
  subtitleText: {
    fontSize: 14,
    letterSpacing: 6,
    color: Colors.emerald,
    marginTop: 8,
    fontFamily: 'Orbitron-Regular',
  },
  tagline: {
    position: 'absolute',
    bottom: height * 0.15,
  },
  taglineText: {
    fontSize: 11,
    letterSpacing: 3,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
  },
});
