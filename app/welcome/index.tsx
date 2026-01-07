import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { FONTS } from '@/constants/fonts';

interface Props {
  onComplete: () => void;
}

export const Welcome = ({ onComplete }: Props) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/logo.svg')}
        style={{ width: 200, height: 60 }}
        contentFit="contain"
      />
      <Text style={styles.subtitle}>Discover. Share. Earn.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06392f',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    fontFamily: FONTS.MEDIUM,
    marginTop: 8,
    color: '#FFE8DD',
    fontSize: 16,
  },
});
