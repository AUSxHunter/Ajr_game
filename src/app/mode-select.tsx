import React, { useState } from 'react';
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
import { GlowButton } from '@/components/ui/GlowButton';
import { GlowText } from '@/components/ui/GlowText';
import { useGameStore } from '@/store/index';
import { Colors } from '@/constants/colors';
import { GameMode, Environment } from '@/store/gameSlice';
import { DifficultyLevel } from '@/constants/difficulties';

type ModeOption = { id: GameMode; label: string; icon: string; desc: string };
type EnvOption = { id: Environment; label: string; icon: string; desc: string };

const MODES: ModeOption[] = [
  { id: 'math', label: 'Math', icon: '∑', desc: 'Arithmetic & algebra challenges' },
  { id: 'islamic', label: 'Islamic', icon: '☪', desc: 'Quran, history & knowledge' },
  { id: 'mixed', label: 'Mixed', icon: '⭐', desc: 'Combine both worlds' },
];

const ENVIRONMENTS: EnvOption[] = [
  { id: 'serenity', label: 'Serenity', icon: '✦', desc: 'Calm atmosphere, no interference' },
  { id: 'wind', label: 'Wind', icon: '💨', desc: 'Gentle drift adds a twist' },
  { id: 'mischief_cat', label: 'Mischief Cat', icon: '🐱', desc: 'A playful cat causes gentle chaos' },
];

const DIFFICULTIES: { level: DifficultyLevel; label: string; desc: string }[] = [
  { level: 1, label: 'Easy', desc: 'More time, smaller shapes' },
  { level: 2, label: 'Medium', desc: 'Balanced challenge' },
  { level: 3, label: 'Hard', desc: 'Less time, large shapes' },
];

export default function ModeSelectScreen() {
  const insets = useSafeAreaInsets();
  const startGame = useGameStore(s => s.startGame);

  const [selectedMode, setSelectedMode] = useState<GameMode | null>(null);
  const [selectedEnv, setSelectedEnv] = useState<Environment | null>(null);
  const [selectedDiff, setSelectedDiff] = useState<DifficultyLevel>(1);

  const canStart = selectedMode !== null && selectedEnv !== null;

  const handleStart = () => {
    if (!selectedMode || !selectedEnv) return;
    startGame(selectedMode, selectedEnv, selectedDiff);
    router.push('/game');
  };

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
            NEW GAME
          </GlowText>
        </View>

        {/* Mode selection */}
        <Text style={styles.sectionLabel}>GAME MODE</Text>
        <View style={styles.cardRow}>
          {MODES.map(m => (
            <Pressable
              key={m.id}
              onPress={() => setSelectedMode(m.id)}
              style={styles.cardWrapper}
            >
              <Panel
                style={styles.card}
                glowing={selectedMode === m.id}
                glowColor={Colors.gold}
              >
                <Text style={styles.cardIcon}>{m.icon}</Text>
                <Text style={[styles.cardLabel, selectedMode === m.id && styles.cardLabelActive]}>
                  {m.label}
                </Text>
                <Text style={styles.cardDesc}>{m.desc}</Text>
              </Panel>
            </Pressable>
          ))}
        </View>

        {/* Environment selection */}
        <Text style={styles.sectionLabel}>ENVIRONMENT</Text>
        <View style={styles.cardRow}>
          {ENVIRONMENTS.map(e => (
            <Pressable
              key={e.id}
              onPress={() => setSelectedEnv(e.id)}
              style={styles.cardWrapper}
            >
              <Panel
                style={styles.card}
                glowing={selectedEnv === e.id}
                glowColor={Colors.emerald}
              >
                <Text style={styles.cardIcon}>{e.icon}</Text>
                <Text style={[styles.cardLabel, selectedEnv === e.id && { color: Colors.emerald }]}>
                  {e.label}
                </Text>
                <Text style={styles.cardDesc}>{e.desc}</Text>
              </Panel>
            </Pressable>
          ))}
        </View>

        {/* Difficulty */}
        <Text style={styles.sectionLabel}>DIFFICULTY</Text>
        <View style={styles.diffRow}>
          {DIFFICULTIES.map(d => (
            <Pressable
              key={d.level}
              onPress={() => setSelectedDiff(d.level)}
              style={[
                styles.diffButton,
                selectedDiff === d.level && styles.diffButtonActive,
              ]}
            >
              <Text style={[
                styles.diffLabel,
                selectedDiff === d.level && styles.diffLabelActive,
              ]}>
                {d.label}
              </Text>
              <Text style={styles.diffDesc}>{d.desc}</Text>
            </Pressable>
          ))}
        </View>

        {/* Start button */}
        <GlowButton
          label="START GAME"
          onPress={handleStart}
          disabled={!canStart}
          variant="gold"
          size="lg"
          style={styles.startButton}
        />

        {!canStart && (
          <Text style={styles.hint}>Select a mode and environment to begin</Text>
        )}
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 8,
  },
  backButton: {
    padding: 8,
  },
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
  sectionLabel: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 3,
    marginTop: 8,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 8,
  },
  cardWrapper: {
    flex: 1,
  },
  card: {
    alignItems: 'center',
    padding: 12,
    gap: 4,
    minHeight: 100,
    justifyContent: 'center',
  },
  cardIcon: {
    fontSize: 24,
    marginBottom: 2,
  },
  cardLabel: {
    fontSize: 12,
    color: Colors.text_primary,
    fontFamily: 'Orbitron-Bold',
    letterSpacing: 1,
  },
  cardLabelActive: {
    color: Colors.gold,
  },
  cardDesc: {
    fontSize: 9,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    lineHeight: 13,
    marginTop: 2,
  },
  diffRow: {
    flexDirection: 'row',
    gap: 8,
  },
  diffButton: {
    flex: 1,
    backgroundColor: Colors.bg_elevated,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border_subtle,
    gap: 3,
  },
  diffButtonActive: {
    borderColor: Colors.gold,
    backgroundColor: Colors.gold + '18',
  },
  diffLabel: {
    fontSize: 12,
    color: Colors.text_secondary,
    fontFamily: 'Orbitron-Bold',
    letterSpacing: 1,
  },
  diffLabelActive: {
    color: Colors.gold,
  },
  diffDesc: {
    fontSize: 9,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
  startButton: {
    marginTop: 16,
  },
  hint: {
    fontSize: 11,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
});
