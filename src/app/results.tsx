import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground } from '@/components/ui/GradientBackground';
import { Panel } from '@/components/ui/Panel';
import { GlowButton } from '@/components/ui/GlowButton';
import { GlowText } from '@/components/ui/GlowText';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { useGameStore, useStatsStore } from '@/store/index';
import { Colors } from '@/constants/colors';
import { formatPercent, formatDuration } from '@/utils/formatUtils';

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function ResultsScreen() {
  const insets = useSafeAreaInsets();
  const {
    score, maxCombo, blocksPlaced, rowsCleared, colsCleared,
    questionsAnswered, questionsCorrect, mode, environment,
    currentDifficulty, startTime, pauseAccum,
    startGame, environment: env,
  } = useGameStore();

  const recordSession = useStatsStore(s => s.recordSession);
  const recorded = useRef(false);

  const durationSeconds = startTime > 0
    ? Math.floor((Date.now() - startTime - pauseAccum) / 1000)
    : 0;

  const accuracy = formatPercent(questionsCorrect, questionsAnswered);

  useEffect(() => {
    if (recorded.current) return;
    recorded.current = true;
    recordSession({
      mode,
      environment,
      difficulty_reached: currentDifficulty,
      score,
      blocks_placed: blocksPlaced,
      rows_cleared: rowsCleared,
      cols_cleared: colsCleared,
      questions_answered: questionsAnswered,
      questions_correct: questionsCorrect,
      max_combo: maxCombo,
      duration_seconds: durationSeconds,
    });
  }, []);

  const badge =
    questionsAnswered > 0 && questionsCorrect === questionsAnswered
      ? { label: 'PERFECT SCHOLAR', color: Colors.gold }
      : maxCombo >= 5
      ? { label: 'COMBO MASTER', color: Colors.emerald }
      : score >= 500
      ? { label: 'HIGH SCORER', color: Colors.emerald }
      : null;

  const handlePlayAgain = () => {
    startGame(mode, environment, currentDifficulty);
    router.replace('/game');
  };

  return (
    <GradientBackground>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <GlowText style={styles.gameOver} glowColor={Colors.gold} intensity="soft">
          GAME OVER
        </GlowText>

        {badge && (
          <View style={[styles.badge, { borderColor: badge.color + '88', backgroundColor: badge.color + '18' }]}>
            <Text style={[styles.badgeText, { color: badge.color }]}>{badge.label}</Text>
          </View>
        )}

        {/* Final score */}
        <View style={styles.scoreSection}>
          <Text style={styles.scoreLabel}>FINAL SCORE</Text>
          <AnimatedNumber value={score} style={styles.scoreValue} />
        </View>

        {/* Stats grid */}
        <Panel style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatBox label="MAX COMBO" value={`×${maxCombo}`} />
            <StatBox label="BLOCKS" value={String(blocksPlaced)} />
            <StatBox label="LINES" value={String(rowsCleared + colsCleared)} />
          </View>
          <View style={[styles.statsRow, styles.statsRowBorder]}>
            <StatBox label="QUESTIONS" value={`${questionsCorrect}/${questionsAnswered}`} />
            <StatBox label="ACCURACY" value={accuracy} />
            <StatBox label="TIME" value={formatDuration(durationSeconds)} />
          </View>
        </Panel>

        <View style={styles.buttons}>
          <GlowButton
            label="PLAY AGAIN"
            onPress={handlePlayAgain}
            variant="gold"
            size="lg"
            style={styles.button}
          />
          <GlowButton
            label="HOME"
            onPress={() => router.replace('/home')}
            variant="ghost"
            size="md"
            style={styles.button}
          />
        </View>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 20,
  },
  gameOver: {
    fontSize: 32,
    letterSpacing: 6,
    color: Colors.text_primary,
  },
  badge: {
    paddingVertical: 5,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: 'Orbitron-Bold',
    letterSpacing: 2,
  },
  scoreSection: {
    alignItems: 'center',
    gap: 4,
  },
  scoreLabel: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 3,
  },
  scoreValue: {
    fontSize: 52,
    color: Colors.gold,
    fontFamily: 'Orbitron-Bold',
  },
  statsGrid: {
    width: '100%',
    padding: 20,
    gap: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statsRowBorder: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: Colors.border_subtle,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  statValue: {
    fontSize: 18,
    color: Colors.text_primary,
    fontFamily: 'Orbitron-Bold',
  },
  statLabel: {
    fontSize: 9,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 1,
  },
  buttons: {
    width: '100%',
    gap: 10,
  },
  button: {
    width: '100%',
  },
});
