import React, { useRef } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Animated,
} from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'gold' | 'emerald' | 'danger' | 'ghost';
  style?: ViewStyle;
  textStyle?: TextStyle;
  size?: 'sm' | 'md' | 'lg';
};

const VARIANTS = {
  gold: {
    bg: Colors.gold,
    text: '#0D0D1A',
    glow: Colors.gold_glow,
    glowColor: Colors.gold,
  },
  emerald: {
    bg: Colors.emerald,
    text: '#0D0D1A',
    glow: Colors.emerald_glow,
    glowColor: Colors.emerald,
  },
  danger: {
    bg: Colors.danger,
    text: '#FFFFFF',
    glow: Colors.danger_glow,
    glowColor: Colors.danger,
  },
  ghost: {
    bg: 'transparent',
    text: Colors.text_primary,
    glow: 'transparent',
    glowColor: Colors.border_subtle,
  },
};

const SIZES = {
  sm: { paddingVertical: 8, paddingHorizontal: 16, fontSize: 12 },
  md: { paddingVertical: 12, paddingHorizontal: 24, fontSize: 14 },
  lg: { paddingVertical: 16, paddingHorizontal: 32, fontSize: 16 },
};

export function GlowButton({
  label,
  onPress,
  disabled,
  variant = 'gold',
  style,
  textStyle,
  size = 'md',
}: Props) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const v = VARIANTS[variant];
  const s = SIZES[size];

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
    }).start();
  };

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[
          styles.button,
          {
            backgroundColor: disabled ? Colors.bg_elevated : v.bg,
            paddingVertical: s.paddingVertical,
            paddingHorizontal: s.paddingHorizontal,
            shadowColor: disabled ? 'transparent' : v.glowColor,
            borderColor: disabled ? Colors.border_subtle : v.glowColor + '88',
          },
        ]}
      >
        <Text
          style={[
            styles.label,
            {
              color: disabled ? Colors.text_muted : v.text,
              fontSize: s.fontSize,
            },
            textStyle,
          ]}
        >
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 4,
  },
  label: {
    fontFamily: 'Orbitron-Bold',
    letterSpacing: 1,
  },
});
