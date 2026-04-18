import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors } from '@/constants/colors';

type Props = {
  totalSeconds: number;
  onExpire: () => void;
};

export function QuestionTimer({ totalSeconds, onExpire }: Props) {
  const progressAnim = useRef(new Animated.Value(1)).current;
  const [remaining, setRemaining] = React.useState(totalSeconds);
  const expiredRef = useRef(false);

  useEffect(() => {
    expiredRef.current = false;
    setRemaining(totalSeconds);
    progressAnim.setValue(1);

    Animated.timing(progressAnim, {
      toValue: 0,
      duration: totalSeconds * 1000,
      useNativeDriver: false,
    }).start();

    const interval = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          if (!expiredRef.current) {
            expiredRef.current = true;
            onExpire();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [totalSeconds]);

  const barColor = progressAnim.interpolate({
    inputRange: [0, 0.3, 1],
    outputRange: [Colors.danger, Colors.gold, Colors.emerald],
  });

  const urgencyColor = remaining <= 5 ? Colors.danger : remaining <= 10 ? Colors.gold : Colors.emerald;

  return (
    <View style={styles.container}>
      <Text style={[styles.countdown, { color: urgencyColor }]}>
        {remaining}
      </Text>
      <View style={styles.barTrack}>
        <Animated.View
          style={[
            styles.barFill,
            {
              flex: progressAnim,
              backgroundColor: barColor,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 4,
  },
  countdown: {
    fontSize: 22,
    fontFamily: 'Orbitron-Bold',
  },
  barTrack: {
    width: 60,
    height: 4,
    backgroundColor: Colors.border_subtle,
    borderRadius: 2,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  barFill: {
    height: 4,
    borderRadius: 2,
  },
});
