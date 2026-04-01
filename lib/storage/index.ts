import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from './keys';

/**
 * Утилиты для работы с AsyncStorage
 */
export const storage = {
  // Онбординг
  async setHasSeenOnboarding(value: boolean): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.HAS_SEEN_ONBOARDING, JSON.stringify(value));
  },

  async getHasSeenOnboarding(): Promise<boolean> {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.HAS_SEEN_ONBOARDING);
    return value ? JSON.parse(value) : false;
  },

  // Подписка
  async setSubscription(type: string): Promise<void> {
    await AsyncStorage.multiSet([
      [STORAGE_KEYS.HAS_ACTIVE_SUBSCRIPTION, JSON.stringify(true)],
      [STORAGE_KEYS.SUBSCRIPTION_TYPE, type],
      [STORAGE_KEYS.SUBSCRIPTION_DATE, new Date().toISOString()],
    ]);
  },

  async getHasActiveSubscription(): Promise<boolean> {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.HAS_ACTIVE_SUBSCRIPTION);
    return value ? JSON.parse(value) : false;
  },

  async getSubscriptionType(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.SUBSCRIPTION_TYPE);
  },

  // Очистка (для тестирования)
  async clearAll(): Promise<void> {
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
  },
};
