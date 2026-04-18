import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet, TextStyle } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  value: number;
  style?: TextStyle;
  duration?: number;
};

export function AnimatedNumber({ value, style, duration = 600 }: Props) {
  const animVal = useRef(new Animated.Value(value)).current;
  const displayRef = useRef(value);
  const [display, setDisplay] = React.useState(value);

  useEffect(() => {
    Animated.timing(animVal, {
      toValue: value,
      duration,
      useNativeDriver: false,
    }).start();

    const id = animVal.addListener(({ value: v }) => {
      const rounded = Math.round(v);
      if (rounded !== displayRef.current) {
        displayRef.current = rounded;
        setDisplay(rounded);
      }
    });
    return () => animVal.removeListener(id);
  }, [value]);

  return (
    <Text style={[styles.text, style]}>
      {display.toLocaleString()}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: Colors.gold,
    fontFamily: 'Orbitron-Bold',
    fontSize: 48,
  },
});
