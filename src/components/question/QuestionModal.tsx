import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  ScrollView,
  Animated,
} from 'react-native';
import { QuestionTimer } from './QuestionTimer';
import { AnswerButton } from './AnswerButton';
import { ActiveQuestion } from '@/store/gameSlice';
import { Colors } from '@/constants/colors';

type AnswerOption = 'a' | 'b' | 'c' | 'd';
type FeedbackState = 'idle' | 'correct' | 'wrong' | 'reveal';

type Props = {
  visible: boolean;
  question: ActiveQuestion | null;
  onAnswer: (option: AnswerOption) => void;
  onTimeout: () => void;
  onClose: () => void;
};

const OPTIONS: AnswerOption[] = ['a', 'b', 'c', 'd'];
const OPTION_LABELS = { a: 'A', b: 'B', c: 'C', d: 'D' };

export function QuestionModal({ visible, question, onAnswer, onTimeout, onClose }: Props) {
  const [selectedOption, setSelectedOption] = useState<AnswerOption | null>(null);
  const [feedbacks, setFeedbacks] = useState<Record<AnswerOption, FeedbackState>>({
    a: 'idle', b: 'idle', c: 'idle', d: 'idle',
  });
  const [showExplanation, setShowExplanation] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  const translateY = React.useRef(new Animated.Value(500)).current;

  useEffect(() => {
    if (visible && question) {
      setSelectedOption(null);
      setFeedbacks({ a: 'idle', b: 'idle', c: 'idle', d: 'idle' });
      setShowExplanation(false);
      setAnswered(false);
      setTimerKey(k => k + 1);
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 18,
        stiffness: 120,
      }).start();
    } else {
      translateY.setValue(500);
    }
  }, [visible, question]);

  const handleSelect = (option: AnswerOption) => {
    if (answered || !question) return;
    setAnswered(true);
    setSelectedOption(option);

    const correct = option === question.correctOption;

    const newFeedbacks: Record<AnswerOption, FeedbackState> = {
      a: 'idle', b: 'idle', c: 'idle', d: 'idle',
    };
    newFeedbacks[option] = correct ? 'correct' : 'wrong';
    if (!correct) newFeedbacks[question.correctOption] = 'reveal';
    setFeedbacks(newFeedbacks);
    setShowExplanation(true);

    onAnswer(option);

    // Close after showing feedback
    setTimeout(() => {
      Animated.timing(translateY, {
        toValue: 500,
        duration: 300,
        useNativeDriver: true,
      }).start(() => onClose());
    }, 2000);
  };

  const handleTimeout = () => {
    if (answered || !question) return;
    setAnswered(true);
    const newFeedbacks: Record<AnswerOption, FeedbackState> = {
      a: 'idle', b: 'idle', c: 'idle', d: 'idle',
    };
    newFeedbacks[question.correctOption] = 'reveal';
    setFeedbacks(newFeedbacks);
    setShowExplanation(true);
    onTimeout();
    setTimeout(() => {
      Animated.timing(translateY, {
        toValue: 500,
        duration: 300,
        useNativeDriver: true,
      }).start(() => onClose());
    }, 2000);
  };

  if (!question) return null;

  const isIslamic = question.mode === 'islamic';
  const modeLabel = isIslamic ? 'KNOWLEDGE' : 'MATH';
  const modeColor = isIslamic ? Colors.emerald : Colors.gold;

  return (
    <Modal visible={visible} transparent animationType="none">
      <View style={styles.overlay}>
        <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
          {/* Header */}
          <View style={styles.header}>
            <View style={[styles.modeBadge, { borderColor: modeColor + '88', backgroundColor: modeColor + '18' }]}>
              <Text style={[styles.modeLabel, { color: modeColor }]}>{modeLabel}</Text>
            </View>
            {!answered && (
              <QuestionTimer
                key={timerKey}
                totalSeconds={question.timeLimit}
                onExpire={handleTimeout}
              />
            )}
            {answered && (
              <View style={styles.rewardHint}>
                {selectedOption === question.correctOption ? (
                  <Text style={[styles.rewardText, { color: Colors.emerald }]}>
                    {isIslamic ? '✦ Beneficial Knowledge Bonus' : '✦ Score Boost'}
                  </Text>
                ) : (
                  <Text style={[styles.rewardText, { color: Colors.text_muted }]}>
                    No bonus this time
                  </Text>
                )}
              </View>
            )}
          </View>

          {/* Prompt */}
          <Text style={styles.prompt}>{question.prompt}</Text>

          {/* Answer buttons */}
          <View style={styles.options}>
            {OPTIONS.map(opt => (
              <AnswerButton
                key={opt}
                label={OPTION_LABELS[opt]}
                text={question.options[opt]}
                feedback={feedbacks[opt]}
                onPress={() => handleSelect(opt)}
                disabled={answered}
              />
            ))}
          </View>

          {/* Explanation */}
          {showExplanation && question.explanation ? (
            <View style={styles.explanation}>
              <Text style={styles.explanationText}>{question.explanation}</Text>
            </View>
          ) : null}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.bg_panel,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 36,
    gap: 16,
    borderTopWidth: 1,
    borderColor: Colors.border_subtle,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modeBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  modeLabel: {
    fontSize: 10,
    fontFamily: 'Orbitron-Bold',
    letterSpacing: 2,
  },
  rewardHint: {},
  rewardText: {
    fontSize: 11,
    fontFamily: 'Inter-Regular',
  },
  prompt: {
    fontSize: 18,
    color: Colors.text_primary,
    fontFamily: 'Inter-Regular',
    lineHeight: 26,
  },
  options: {
    gap: 8,
  },
  explanation: {
    backgroundColor: Colors.bg_elevated,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border_subtle,
  },
  explanationText: {
    fontSize: 12,
    color: Colors.text_secondary,
    fontFamily: 'Inter-Regular',
    lineHeight: 18,
  },
});
