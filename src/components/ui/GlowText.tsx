import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  children: React.ReactNode;
  style?: TextStyle;
  glowColor?: string;
  intensity?: 'soft' | 'medium' | 'strong';
};

export function GlowText({ children, style, glowColor, intensity = 'medium' }: Props) {
  const shadowRadius = intensity === 'soft' ? 4 : intensity === 'medium' ? 8 : 16;
  const color = glowColor ?? Colors.gold;

  return (
    <Text
      style={[
        styles.text,
        {
          textShadowColor: color,
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: shadowRadius,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: Colors.text_primary,
    fontFamily: 'Orbitron-Bold',
  },
});
