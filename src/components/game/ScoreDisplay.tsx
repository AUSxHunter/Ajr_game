import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors } from '@/constants/colors';
import { formatScore } from '@/utils/formatUtils';

type Props = {
  score: number;
  highScore: number;
  combo: number;
};

export function ScoreDisplay({ score, highScore, combo }: Props) {
  const popAnim = useRef(new Animated.Value(1)).current;
  const prevScore = useRef(score);

  useEffect(() => {
    if (score !== prevScore.current) {
      prevScore.current = score;
      Animated.sequence([
        Animated.timing(popAnim, { toValue: 1.2, duration: 80, useNativeDriver: true }),
        Animated.spring(popAnim, { toValue: 1, useNativeDriver: true, speed: 20 }),
      ]).start();
    }
  }, [score]);

  return (
    <View style={styles.container}>
      <View style={styles.mainScore}>
        <Text style={styles.label}>SCORE</Text>
        <Animated.Text
          style={[styles.score, { transform: [{ scale: popAnim }] }]}
        >
          {formatScore(score)}
        </Animated.Text>
      </View>

      <View style={styles.sideStats}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>BEST</Text>
          <Text style={styles.statValue}>{formatScore(Math.max(score, highScore))}</Text>
        </View>
        {combo > 1 && (
          <View style={[styles.statItem, styles.combo]}>
            <Text style={styles.statLabel}>COMBO</Text>
            <Text style={[styles.statValue, styles.comboValue]}>×{combo}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  mainScore: {
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 2,
  },
  score: {
    fontSize: 36,
    color: Colors.gold,
    fontFamily: 'Orbitron-Bold',
    textShadowColor: Colors.gold,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  sideStats: {
    alignItems: 'flex-end',
    gap: 4,
  },
  statItem: {
    alignItems: 'flex-end',
  },
  statLabel: {
    fontSize: 9,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 2,
  },
  statValue: {
    fontSize: 14,
    color: Colors.text_secondary,
    fontFamily: 'Orbitron-Bold',
  },
  combo: {},
  comboValue: {
    color: Colors.emerald,
    textShadowColor: Colors.emerald,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
});
