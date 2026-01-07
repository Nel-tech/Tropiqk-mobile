import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useState } from 'react';
import { ONBOARDING_SLIDES } from '../../../constants/onboarding';
import { FONTS } from '@/constants/fonts';

interface Props {
  onComplete: () => void;
}

export const OnboardingScreen = ({ onComplete }: Props) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < ONBOARDING_SLIDES.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const slide = ONBOARDING_SLIDES[currentSlide];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={slide.image} 
          style={styles.image} 
          resizeMode="contain"
        />
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>
      </View>

      <View style={styles.pagination}>
        {ONBOARDING_SLIDES.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentSlide === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      <Pressable style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>
          {currentSlide === ONBOARDING_SLIDES.length - 1 ? 'Get Started' : 'Next'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06392f',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    marginBottom: 60,
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 30,
  },
  title: {
    color: '#FFFFFF',
    fontFamily: FONTS.SEMIBOLD,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
  },
  description: {
    color: '#FFE8DD',
    fontFamily: FONTS.REGULAR,
    fontSize: 16,
    textAlign: 'center',
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
    width: 24,
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 30,
  },
  buttonText: {
    color: '#06392f',
    fontSize: 18,
    fontWeight: '700',
  },
});