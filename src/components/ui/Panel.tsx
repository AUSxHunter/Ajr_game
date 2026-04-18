import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  glowing?: boolean;
  glowColor?: string;
};

export function Panel({ children, style, glowing, glowColor }: Props) {
  return (
    <View
      style={[
        styles.panel,
        glowing && {
          shadowColor: glowColor ?? Colors.gold,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.6,
          shadowRadius: 12,
          elevation: 8,
          borderColor: (glowColor ?? Colors.gold) + '55',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: Colors.bg_panel,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border_subtle,
    padding: 16,
  },
});
