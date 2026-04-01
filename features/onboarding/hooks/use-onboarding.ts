import { useState } from 'react';
import { router } from 'expo-router';
import { storage } from '@/lib/storage';
import { ONBOARDING_SLIDES } from '../constants';

export function useOnboarding() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  const isLastSlide = currentIndex === ONBOARDING_SLIDES.length - 1;

  const handleNext = async () => {
    if (isLastSlide) {
      setLoading(true);
      await storage.setHasSeenOnboarding(true);
      setLoading(false);
      router.replace('/(paywall)');
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleSkip = async () => {
    setLoading(true);
    await storage.setHasSeenOnboarding(true);
    setLoading(false);
    router.replace('/(paywall)');
  };

  return {
    currentIndex,
    currentSlide: ONBOARDING_SLIDES[currentIndex],
    isLastSlide,
    loading,
    handleNext,
    handleSkip,
  };
}
