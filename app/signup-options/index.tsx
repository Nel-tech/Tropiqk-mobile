import { Animated, StyleSheet } from 'react-native';
import { SignupOptions } from '@/components/ui/signup-options';
import { useFadeAnimation } from '@/hooks/useFadeAnimation';

export default function SignupOptionsRoute() {
  const { fadeAnim } = useFadeAnimation();

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <SignupOptions />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
