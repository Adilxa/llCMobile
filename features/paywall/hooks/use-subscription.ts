import { useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import { storage } from '@/lib/storage';
import { SUBSCRIPTION_PLANS } from '../constants';

export function useSubscription() {
  const [selectedPlanId, setSelectedPlanId] = useState(SUBSCRIPTION_PLANS[1].id); // yearly по умолчанию
  const [loading, setLoading] = useState(false);

  const selectedPlan = SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId);

  const handlePurchase = async () => {
    if (!selectedPlan) return;

    setLoading(true);

    // Эмуляция процесса покупки (задержка 1.5 секунды)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      // Сохранить подписку
      await storage.setSubscription(selectedPlan.id);

      Alert.alert(
        'Успех!',
        `Вы успешно оформили подписку "${selectedPlan.period === 'monthly' ? 'Месяц' : 'Год'}"`,
        [
          {
            text: 'OK',
            onPress: () => {
              router.replace('/(tabs)');
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось оформить подписку. Попробуйте снова.');
    } finally {
      setLoading(false);
    }
  };

  return {
    plans: SUBSCRIPTION_PLANS,
    selectedPlanId,
    selectedPlan,
    loading,
    setSelectedPlanId,
    handlePurchase,
  };
}
