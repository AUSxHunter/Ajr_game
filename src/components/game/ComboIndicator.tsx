import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  combo: number;
};

export function ComboIndicator({ combo }: Props) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (combo >= 2) {
      scaleAnim.setValue(0.5);
      opacityAnim.setValue(0);
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 15 }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.timing(opacityAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start();
    }
  }, [combo]);

  if (combo < 2) return null;

  const comboColor =
    combo >= 8 ? Colors.gold :
    combo >= 5 ? Colors.emerald :
    Colors.emerald_dim;

  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
      ]}
    >
      <Text style={[styles.flameIcon]}>
        {combo >= 8 ? '🔥🔥' : '🔥'}
      </Text>
      <Text style={[styles.text, { color: comboColor }]}>
        ×{combo} COMBO
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  flameIcon: {
    fontSize: 14,
  },
  text: {
    fontSize: 13,
    fontFamily: 'Orbitron-Bold',
    letterSpacing: 2,
    textShadowColor: Colors.emerald,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
});
