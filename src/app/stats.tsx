import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground } from '@/components/ui/GradientBackground';
import { Panel } from '@/components/ui/Panel';
import { GlowText } from '@/components/ui/GlowText';
import { useStatsStore } from '@/store/index';
import { Colors } from '@/constants/colors';
import { formatScore, formatPercent, formatDate, formatDuration } from '@/utils/formatUtils';

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statRowLabel}>{label}</Text>
      <Text style={styles.statRowValue}>{value}</Text>
    </View>
  );
}

export default function StatsScreen() {
  const insets = useSafeAreaInsets();
  const { stats, recentSessions } = useStatsStore();

  const accuracy = formatPercent(stats.total_questions_correct, stats.total_questions_answered);

  return (
    <GradientBackground>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← BACK</Text>
          </Pressable>
          <GlowText style={styles.title} glowColor={Colors.gold} intensity="soft">
            STATS
          </GlowText>
        </View>

        {/* Lifetime */}
        <Panel style={styles.panel}>
          <Text style={styles.sectionTitle}>LIFETIME</Text>
          <StatRow label="Best Score" value={formatScore(stats.best_score)} />
          <StatRow label="Games Played" value={String(stats.total_games)} />
          <StatRow label="Total Score" value={formatScore(stats.total_score)} />
          <StatRow label="Best Combo" value={`×${stats.best_combo}`} />
          <StatRow label="Lines Cleared" value={String(stats.total_rows_cleared)} />
          <StatRow label="Blocks Placed" value={String(stats.total_blocks_placed)} />
          <StatRow label="Questions Answered" value={String(stats.total_questions_answered)} />
          <StatRow label="Correct Answers" value={String(stats.total_questions_correct)} />
          <StatRow label="Accuracy" value={accuracy} />
        </Panel>

        {/* Recent sessions */}
        {recentSessions.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>RECENT GAMES</Text>
            {recentSessions.map((session, i) => (
              <View key={i} style={styles.sessionRow}>
                <View style={styles.sessionLeft}>
                  <Text style={styles.sessionMode}>
                    {session.mode === 'math' ? '∑' : session.mode === 'islamic' ? '☪' : '⭐'}
                    {' '}{session.mode.toUpperCase()}
                  </Text>
                  <Text style={styles.sessionDate}>{formatDate(session.played_at ?? '')}</Text>
                </View>
                <View style={styles.sessionRight}>
                  <Text style={styles.sessionScore}>{formatScore(session.score)}</Text>
                  <Text style={styles.sessionDetail}>
                    ×{session.max_combo} combo · {session.questions_correct}/{session.questions_answered}Q
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {stats.total_games === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No games played yet.</Text>
            <Text style={styles.emptySubtext}>Start your first game to see stats here.</Text>
          </View>
        )}
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backButton: { padding: 8 },
  backText: {
    fontSize: 11,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 1,
  },
  title: {
    fontSize: 22,
    letterSpacing: 4,
    color: Colors.text_primary,
  },
  panel: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 3,
    marginBottom: 4,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border_subtle,
  },
  statRowLabel: {
    fontSize: 12,
    color: Colors.text_secondary,
    fontFamily: 'Inter-Regular',
  },
  statRowValue: {
    fontSize: 14,
    color: Colors.text_primary,
    fontFamily: 'Orbitron-Bold',
  },
  section: {
    gap: 8,
  },
  sectionLabel: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 3,
  },
  sessionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.bg_panel,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border_subtle,
  },
  sessionLeft: { gap: 2 },
  sessionMode: {
    fontSize: 12,
    color: Colors.text_primary,
    fontFamily: 'Orbitron-Bold',
    letterSpacing: 1,
  },
  sessionDate: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
  },
  sessionRight: { alignItems: 'flex-end', gap: 2 },
  sessionScore: {
    fontSize: 16,
    color: Colors.gold,
    fontFamily: 'Orbitron-Bold',
  },
  sessionDetail: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 8,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.text_secondary,
    fontFamily: 'Inter-Regular',
  },
  emptySubtext: {
    fontSize: 11,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
  },
});
