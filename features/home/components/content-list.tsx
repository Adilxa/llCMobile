import React from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import { Spacing } from '@/constants/theme';
import { ContentCard } from './content-card';
import { CONTENT_ITEMS } from '../constants';

export function ContentList() {
  const handleItemPress = (title: string) => {
    Alert.alert('Открыть', `Вы выбрали: ${title}`);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {CONTENT_ITEMS.map((item) => (
        <ContentCard key={item.id} item={item} onPress={() => handleItemPress(item.title)} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
  },
});
