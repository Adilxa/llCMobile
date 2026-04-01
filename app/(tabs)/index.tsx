import React from 'react';
import { StyleSheet, SafeAreaView, View } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { ContentList } from '@/features/home/components/content-list';
import { Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <ThemedText type="title">Главная</ThemedText>
          <ThemedText style={styles.subtitle}>
            Добро пожаловать в премиум контент
          </ThemedText>
        </View>
        <ContentList />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    padding: Spacing.md,
    paddingTop: Spacing.lg,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: Spacing.xs,
  },
});
