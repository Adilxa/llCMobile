export interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  icon: string; // SF Symbol name
}

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Добро пожаловать',
    description: 'Откройте для себя новые возможности с нашим приложением',
    icon: 'star.fill',
  },
  {
    id: '2',
    title: 'Премиум функции',
    description: 'Получите доступ к эксклюзивному контенту и инструментам',
    icon: 'crown.fill',
  },
];
