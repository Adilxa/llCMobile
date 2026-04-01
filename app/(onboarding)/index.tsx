import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { OnboardingSlide } from '@/features/onboarding/components/onboarding-slide';
import { useOnboarding } from '@/features/onboarding/hooks/use-onboarding';
import { Spacing } from '@/constants/theme';

export default function OnboardingScreen() {
  const { currentSlide, isLastSlide, loading, handleNext, handleSkip } = useOnboarding();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.skipContainer}>
          {!isLastSlide && (
            <Button variant="ghost" onPress={handleSkip} disabled={loading}>
              Пропустить
            </Button>
          )}
        </View>

        <View style={styles.content}>
          <OnboardingSlide slide={currentSlide} />
        </View>

        <View style={styles.footer}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={handleNext}
            loading={loading}
          >
            {isLastSlide ? 'Начать' : 'Продолжить'}
          </Button>
        </View>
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
  skipContainer: {
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  content: {
    flex: 1,
  },
  footer: {
    padding: Spacing.md,
  },
});
