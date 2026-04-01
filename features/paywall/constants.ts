import { SubscriptionPlan } from '@/types/subscription';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'monthly',
    period: 'monthly',
    price: 9.99,
    priceLabel: '$9.99/месяц',
    features: [
      'Доступ ко всем функциям',
      'Без рекламы',
      'Приоритетная поддержка',
    ],
  },
  {
    id: 'yearly',
    period: 'yearly',
    price: 59.99,
    priceLabel: '$59.99/год',
    originalPrice: 119.88,
    discount: 50,
    features: [
      'Все функции месячной подписки',
      'Скидка 50%',
      'Эксклюзивный контент',
      'Ранний доступ к новинкам',
    ],
    popular: true,
  },
];

export const PAYWALL_FEATURES = [
  { icon: 'checkmark.circle.fill', text: 'Безлимитный доступ' },
  { icon: 'star.fill', text: 'Премиум контент' },
  { icon: 'shield.fill', text: 'Безопасность данных' },
  { icon: 'arrow.clockwise', text: 'Регулярные обновления' },
];
