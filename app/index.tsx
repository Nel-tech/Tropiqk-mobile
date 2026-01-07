import { Animated, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Welcome } from '@/app/welcome';
import { useFadeAnimation } from '@/hooks/useFadeAnimation';

export default function Index() {
  const router = useRouter();
  const { fadeAnim, fadeOut } = useFadeAnimation();

  const handleWelcomeComplete = () => {
    fadeOut(() => {
      router.replace('/onboarding');
    });
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Welcome onComplete={handleWelcomeComplete} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
