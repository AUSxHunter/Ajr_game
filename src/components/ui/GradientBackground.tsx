import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/colors';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  colors?: [string, string, ...string[]];
};

export function GradientBackground({ children, style, colors }: Props) {
  return (
    <LinearGradient
      colors={colors ?? [Colors.bg_deep, Colors.bg_surface, Colors.bg_panel]}
      locations={[0, 0.5, 1]}
      style={[styles.container, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
