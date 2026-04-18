import React, { useRef } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  Animated,
  View,
} from 'react-native';
import { Colors } from '@/constants/colors';

type FeedbackState = 'idle' | 'correct' | 'wrong' | 'reveal';

type Props = {
  label: string; // 'A' | 'B' | 'C' | 'D'
  text: string;
  feedback: FeedbackState;
  onPress: () => void;
  disabled: boolean;
};

export function AnswerButton({ label, text, feedback, onPress, disabled }: Props) {
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: -8, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const bgColor =
    feedback === 'correct'
      ? Colors.emerald + '33'
      : feedback === 'wrong'
      ? Colors.danger + '33'
      : feedback === 'reveal'
      ? Colors.emerald + '22'
      : Colors.bg_elevated;

  const borderColor =
    feedback === 'correct'
      ? Colors.emerald
      : feedback === 'wrong'
      ? Colors.danger
      : feedback === 'reveal'
      ? Colors.emerald + '88'
      : Colors.border_subtle;

  const labelColor =
    feedback === 'correct'
      ? Colors.emerald
      : feedback === 'wrong'
      ? Colors.danger
      : Colors.text_muted;

  const handlePress = () => {
    if (disabled) return;
    onPress();
  };

  // Trigger shake on wrong
  React.useEffect(() => {
    if (feedback === 'wrong') triggerShake();
  }, [feedback]);

  return (
    <Animated.View style={{ transform: [{ translateX: shakeAnim }] }}>
      <Pressable
        onPress={handlePress}
        disabled={disabled}
        style={[
          styles.button,
          { backgroundColor: bgColor, borderColor },
        ]}
      >
        <View style={[styles.labelBadge, { borderColor: labelColor }]}>
          <Text style={[styles.labelText, { color: labelColor }]}>{label}</Text>
        </View>
        <Text style={styles.text} numberOfLines={2}>
          {text}
        </Text>
        {feedback === 'correct' && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 10,
  },
  labelBadge: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  labelText: {
    fontSize: 11,
    fontFamily: 'Orbitron-Bold',
  },
  text: {
    flex: 1,
    fontSize: 13,
    color: Colors.text_primary,
    fontFamily: 'Inter-Regular',
    lineHeight: 18,
  },
  checkmark: {
    fontSize: 16,
    color: Colors.emerald,
    fontFamily: 'Orbitron-Bold',
  },
});
