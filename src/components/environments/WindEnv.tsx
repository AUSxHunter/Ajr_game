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
const PARTICLE_COUNT = 12;

type WindParticle = {
  y: number;
  size: number;
  speed: number;
  delay: number;
  opacity: number;
};

function generateWindParticles(): WindParticle[] {
  return Array.from({ length: PARTICLE_COUNT }, () => ({
    y: Math.random() * height,
    size: 1 + Math.random() * 2,
    speed: 3000 + Math.random() * 3000,
    delay: Math.random() * 4000,
    opacity: 0.1 + Math.random() * 0.2,
  }));
}

const windParticles = generateWindParticles();

function WindParticleView({ p }: { p: WindParticle }) {
  const translateX = useSharedValue(-50);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateX.value = withDelay(
      p.delay,
      withRepeat(
        withSequence(
          withTiming(width + 50, { duration: p.speed, easing: Easing.linear }),
          withTiming(-50, { duration: 0 })
        ),
        -1,
        false
      )
    );

    opacity.value = withDelay(
      p.delay,
      withRepeat(
        withSequence(
          withTiming(p.opacity, { duration: 300 }),
          withTiming(p.opacity, { duration: p.speed - 600 }),
          withTiming(0, { duration: 300 })
        ),
        -1,
        false
      )
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.windLine,
        style,
        {
          top: p.y,
          height: p.size,
          width: 40 + Math.random() * 60,
          backgroundColor: '#8899FF',
        },
      ]}
    />
  );
}

// Wind direction indicator
function WindIndicator() {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.6, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, []);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View style={[styles.windIndicator, style]}>
      <Text style={styles.windText}>💨</Text>
    </Animated.View>
  );
}

export function WindEnv() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {windParticles.map((p, i) => (
        <WindParticleView key={i} p={p} />
      ))}
      <WindIndicator />
    </View>
  );
}

const styles = StyleSheet.create({
  windLine: {
    position: 'absolute',
    borderRadius: 1,
  },
  windIndicator: {
    position: 'absolute',
    top: 80,
    right: 16,
  },
  windText: {
    fontSize: 18,
  },
});
