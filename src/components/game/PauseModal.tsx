import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { GlowButton } from '@/components/ui/GlowButton';
import { GlowText } from '@/components/ui/GlowText';
import { Panel } from '@/components/ui/Panel';
import { Colors } from '@/constants/colors';

type Props = {
  visible: boolean;
  score: number;
  onResume: () => void;
  onQuit: () => void;
};

export function PauseModal({ visible, score, onResume, onQuit }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.overlay} onPress={onResume}>
        <Pressable onPress={() => {}} style={styles.modalContent}>
          <Panel style={styles.panel}>
            <GlowText style={styles.title} glowColor={Colors.gold}>
              PAUSED
            </GlowText>
            <Text style={styles.scoreLabel}>
              Score: <Text style={styles.scoreValue}>{score.toLocaleString()}</Text>
            </Text>

            <View style={styles.buttons}>
              <GlowButton
                label="RESUME"
                onPress={onResume}
                variant="gold"
                size="md"
                style={styles.button}
              />
              <GlowButton
                label="QUIT"
                onPress={onQuit}
                variant="ghost"
                size="md"
                style={styles.button}
              />
            </View>
          </Panel>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    width: '80%',
    maxWidth: 320,
  },
  panel: {
    alignItems: 'center',
    gap: 16,
    padding: 28,
  },
  title: {
    fontSize: 28,
    letterSpacing: 4,
    color: Colors.gold,
  },
  scoreLabel: {
    fontSize: 13,
    color: Colors.text_muted,
    fontFamily: 'Inter-Regular',
  },
  scoreValue: {
    color: Colors.text_primary,
    fontFamily: 'Orbitron-Bold',
  },
  buttons: {
    width: '100%',
    gap: 10,
    marginTop: 8,
  },
  button: {
    width: '100%',
  },
});
