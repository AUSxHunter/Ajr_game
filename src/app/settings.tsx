import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground } from '@/components/ui/GradientBackground';
import { Panel } from '@/components/ui/Panel';
import { GlowText } from '@/components/ui/GlowText';
import { useSettingsStore } from '@/store/index';
import { Colors } from '@/constants/colors';

function SettingRow({
  label,
  description,
  value,
  onToggle,
}: {
  label: string;
  description?: string;
  value: boolean;
  onToggle: () => void;
}) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingLabel}>{label}</Text>
        {description && <Text style={styles.settingDesc}>{description}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: Colors.border_subtle, true: Colors.emerald_dim }}
        thumbColor={value ? Colors.emerald : Colors.text_muted}
      />
    </View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const {
    soundEnabled, hapticEnabled, musicEnabled,
    toggleSound, toggleHaptic, toggleMusic,
  } = useSettingsStore();

  return (
    <GradientBackground>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← BACK</Text>
          </Pressable>
          <GlowText style={styles.title} glowColor={Colors.gold} intensity="soft">
            SETTINGS
          </GlowText>
        </View>

        {/* Audio section */}
        <Panel style={styles.panel}>
          <Text style={styles.sectionTitle}>AUDIO</Text>
          <SettingRow
            label="Sound Effects"
            description="Block placement, clears, answers"
            value={soundEnabled}
            onToggle={toggleSound}
          />
          <SettingRow
            label="Music"
            description="Background ambient music"
            value={musicEnabled}
            onToggle={toggleMusic}
          />
        </Panel>

        {/* Haptics */}
        <Panel style={styles.panel}>
          <Text style={styles.sectionTitle}>FEEDBACK</Text>
          <SettingRow
            label="Haptic Feedback"
            description="Vibration on placement and answers"
            value={hapticEnabled}
            onToggle={toggleHaptic}
          />
        </Panel>

        {/* About */}
        <Panel style={styles.panel}>
          <Text style={styles.sectionTitle}>ABOUT</Text>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Game</Text>
            <Text style={styles.aboutValue}>Ajr — Block & Learn</Text>
          </View>
          <Text style={styles.aboutDesc}>
            A premium offline puzzle game where knowledge is your power.
            Play anytime, anywhere.
          </Text>
        </Panel>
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
    gap: 14,
  },
  sectionTitle: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 3,
    marginBottom: 2,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border_subtle,
  },
  settingInfo: {
    flex: 1,
    marginRight: 12,
    gap: 2,
  },
  settingLabel: {
    fontSize: 14,
    color: Colors.text_primary,
    fontFamily: 'Inter-Regular',
  },
  settingDesc: {
    fontSize: 11,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border_subtle,
  },
  aboutLabel: {
    fontSize: 13,
    color: Colors.text_secondary,
    fontFamily: 'Inter-Regular',
  },
  aboutValue: {
    fontSize: 13,
    color: Colors.text_primary,
    fontFamily: 'Orbitron-Regular',
  },
  aboutDesc: {
    fontSize: 11,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
    lineHeight: 18,
    marginTop: 4,
  },
});
