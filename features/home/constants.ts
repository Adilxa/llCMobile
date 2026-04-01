export interface ContentItem {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
}

export const CONTENT_ITEMS: ContentItem[] = [
  {
    id: '1',
    title: 'Премиум урок 1',
    description: 'Изучите основы с нашим экспертом',
    category: 'Обучение',
    icon: 'book.fill',
  },
  {
    id: '2',
    title: 'Эксклюзивный контент',
    description: 'Доступно только для подписчиков',
    category: 'Премиум',
    icon: 'star.fill',
  },
  {
    id: '3',
    title: 'Мастер-класс',
    description: 'Продвинутые техники и приемы',
    category: 'Продвинутый',
    icon: 'crown.fill',
  },
  {
    id: '4',
    title: 'Практические задания',
    description: 'Закрепите полученные знания',
    category: 'Практика',
    icon: 'checkmark.circle.fill',
  },
  {
    id: '5',
    title: 'Сертификация',
    description: 'Получите официальный сертификат',
    category: 'Достижения',
    icon: 'rosette',
  },
];
