
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/Button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, SafeAreaView, StyleSheet, View } from 'react-native';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    title: 'Welcome to DOER',
    description: 'Deliver, Optimize, Expand, Reach. The AI-powered concern resolution platform for educational institutions.',
    icon: 'checkmark.circle.fill',
  },
  {
    title: 'AI-Powered Prioritization',
    description: 'Our smart AI automatically tags and prioritizes concerns based on urgency and context.',
    icon: 'bolt.fill',
  },
  {
    title: '24/7 Monitoring',
    description: 'Real-time detection and auto-escalation ensure no concern goes unnoticed.',
    icon: 'clock.fill',
  },
  {
    title: 'Real-time Collaboration',
    description: 'Seamless communication between parents and teachers for faster resolution.',
    icon: 'person.2.fill',
  },
];

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.replace('/login' as any);
    }
  };

  const handleSkip = () => {
    router.replace('/login' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.content}>
        <View style={styles.slideContainer}>
          <IconSymbol 
            name={SLIDES[currentSlide].icon as any} 
            size={100} 
            color={Colors.light.accent} 
            style={{ marginBottom: 40 }}
          />
          <ThemedText type="title" style={styles.title}>{SLIDES[currentSlide].title}</ThemedText>
          <ThemedText style={styles.description}>{SLIDES[currentSlide].description}</ThemedText>
        </View>

        <View style={styles.footer}>
          <View style={styles.pagination}>
            {SLIDES.map((_, index) => (
              <View 
                key={index} 
                style={[
                  styles.dot, 
                  { backgroundColor: index === currentSlide ? Colors.light.accent : '#ccc' }
                ]} 
              />
            ))}
          </View>
          
          <View style={styles.buttonContainer}>
            {currentSlide < SLIDES.length - 1 && (
               <Button title="Skip" variant="ghost" onPress={handleSkip} style={{ flex: 1, marginRight: 10 }} />
            )}
            <Button 
              title={currentSlide === SLIDES.length - 1 ? "Get Started" : "Next"} 
              onPress={handleNext} 
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  slideContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 16,
    color: Colors.light.primary,
  },
  description: {
    textAlign: 'center',
    color: Colors.light.textSecondary,
    fontSize: 18,
  },
  footer: {
    paddingBottom: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
});
