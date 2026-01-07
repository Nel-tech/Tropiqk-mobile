import { Animated, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingScreen } from '@/components/ui/onboarding';
import { useFadeAnimation } from '@/hooks/useFadeAnimation';

export default function OnboardingRoute() {
  const router = useRouter();
  const { fadeAnim, fadeOut } = useFadeAnimation();

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <OnboardingScreen
        onComplete={() =>
          fadeOut(() => router.replace('/signup-options'))
        }
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
