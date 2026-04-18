import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '@/constants/colors';

const { width, height } = Dimensions.get('window');

const CAT_Y = height * 0.55; // walks across the middle of the screen
const CAT_INTERVAL = 10000; // walk every 10s
const CAT_WALK_DURATION = 5000;

function CatSprite() {
  const translateX = useSharedValue(width + 100);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const startWalk = () => {
      translateX.value = width + 100;
      opacity.value = withTiming(1, { duration: 200 });

      translateX.value = withSequence(
        withTiming(-150, {
          duration: CAT_WALK_DURATION,
          easing: Easing.linear,
        }),
        withTiming(-150, { duration: 0 })
      );

      // Subtle vertical bob while walking
      translateY.value = withRepeat(
        withTiming(6, { duration: 400, easing: Easing.inOut(Easing.sin) }),
        Math.ceil(CAT_WALK_DURATION / 800),
        true
      );

      setTimeout(() => {
        opacity.value = withTiming(0, { duration: 300 });
      }, CAT_WALK_DURATION - 300);
    };

    // First walk after 3s
    const initialTimer = setTimeout(() => {
      startWalk();

      // Subsequent walks on interval
      const interval = setInterval(startWalk, CAT_INTERVAL);
      return () => clearInterval(interval);
    }, 3000);

    return () => clearTimeout(initialTimer);
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.cat, style]}>
      <Text style={styles.catEmoji}>🐱</Text>
    </Animated.View>
  );
}

export function MischiefCatEnv() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <CatSprite />
    </View>
  );
}

const styles = StyleSheet.create({
  cat: {
    position: 'absolute',
    top: CAT_Y,
    zIndex: 10,
  },
  catEmoji: {
    fontSize: 32,
  },
});
