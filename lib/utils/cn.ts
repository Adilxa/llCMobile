import { StyleProp } from 'react-native';

/**
 * Утилита для объединения стилей (аналог cn из shadcn)
 */
export function cn<T>(...styles: (StyleProp<T> | undefined | false)[]): StyleProp<T> {
  return styles.filter(Boolean) as StyleProp<T>;
}
