import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GradientBackground } from '@/components/ui/GradientBackground';
import { GlowText } from '@/components/ui/GlowText';
import { GlowButton } from '@/components/ui/GlowButton';
import { useStatsStore } from '@/store/index';
import { Colors } from '@/constants/colors';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const stats = useStatsStore(s => s.stats);

  const headerOpacity = useSharedValue(0);
  const buttonsOpacity = useSharedValue(0);

  const headerStyle = useAnimatedStyle(() => ({ opacity: headerOpacity.value }));
  const buttonsStyle = useAnimatedStyle(() => ({ opacity: buttonsOpacity.value }));

  useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) });
    buttonsOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
  }, []);

  return (
    <GradientBackground>
      <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
        {/* Header */}
        <Animated.View style={[styles.header, headerStyle]}>
          <GlowText style={styles.logoText} glowColor={Colors.gold} intensity="strong">
            AJR
          </GlowText>
          <GlowText style={styles.subtitle} glowColor={Colors.emerald} intensity="soft">
            BLOCK & LEARN
          </GlowText>

          {stats.best_score > 0 && (
            <View style={styles.highScoreRow}>
              <Text style={styles.highScoreLabel}>BEST</Text>
              <GlowText style={styles.highScoreValue} glowColor={Colors.gold_dim} intensity="soft">
                {stats.best_score.toLocaleString()}
              </GlowText>
            </View>
          )}
        </Animated.View>

        {/* Buttons */}
        <Animated.View style={[styles.buttons, buttonsStyle]}>
          <GlowButton
            label="PLAY"
            onPress={() => router.push('/mode-select')}
            variant="gold"
            size="lg"
            style={styles.playButton}
          />
          <GlowButton
            label="STATS"
            onPress={() => router.push('/stats')}
            variant="ghost"
            size="md"
            style={styles.secondaryButton}
          />
          <GlowButton
            label="SETTINGS"
            onPress={() => router.push('/settings')}
            variant="ghost"
            size="md"
            style={styles.secondaryButton}
          />
        </Animated.View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {stats.total_games > 0
              ? `${stats.total_games} games played · ${stats.total_questions_answered} questions answered`
              : 'Start your first game'}
          </Text>
        </View>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
  },
  logoText: {
    fontSize: 56,
    letterSpacing: 10,
    color: Colors.gold,
  },
  subtitle: {
    fontSize: 12,
    letterSpacing: 5,
    color: Colors.emerald,
    fontFamily: 'Orbitron-Regular',
    marginTop: 4,
  },
  highScoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
  },
  highScoreLabel: {
    fontSize: 10,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 2,
  },
  highScoreValue: {
    fontSize: 18,
    color: Colors.gold,
    fontFamily: 'Orbitron-Bold',
  },
  buttons: {
    width: '100%',
    gap: 12,
    alignItems: 'center',
  },
  playButton: {
    width: '100%',
  },
  secondaryButton: {
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.border_subtle,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
});
