import { useCallback } from 'react';
import * as Haptics from 'expo-haptics';
import { useSettingsStore } from '@/store/index';

export function useHaptics() {
  const hapticEnabled = useSettingsStore(s => s.hapticEnabled);

  const lightImpact = useCallback(() => {
    if (!hapticEnabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [hapticEnabled]);

  const mediumImpact = useCallback(() => {
    if (!hapticEnabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, [hapticEnabled]);

  const successNotification = useCallback(() => {
    if (!hapticEnabled) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [hapticEnabled]);

  const errorNotification = useCallback(() => {
    if (!hapticEnabled) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  }, [hapticEnabled]);

  const warningNotification = useCallback(() => {
    if (!hapticEnabled) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  }, [hapticEnabled]);

  return {
    lightImpact,
    mediumImpact,
    successNotification,
    errorNotification,
    warningNotification,
  };
}
