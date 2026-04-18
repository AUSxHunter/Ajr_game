import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  onPress: () => void;
};

export function PauseButton({ onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.button} hitSlop={12}>
      <Text style={styles.icon}>⏸</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: Colors.bg_elevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border_subtle,
  },
  icon: {
    fontSize: 16,
    color: Colors.text_secondary,
  },
});
