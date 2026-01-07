import { View, Text, StyleSheet, Pressable, SafeAreaView } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { FONTS } from '@/constants/fonts';

type UserType = 'Artist' | 'Fan';

export const SignupOptions = () => {
  const [selectedType, setSelectedType] = useState<UserType | null>(null);
  const [loading, setIsLoading] = useState(false);

  const handleClicked = () => {
    if (!selectedType) return;

    if (selectedType === 'Artist') {
      router.push('/auth/signup');
      return;
    }
    // Fan logic here
  };

  const options = [
    {
      type: 'Artist' as UserType,
      icon: 'mic-outline' as const,
      activeIcon: 'mic' as const,
      title: 'Artist',
      description: 'Share your music and grow your fanbase',
    },
    {
      type: 'Fan' as UserType,
      icon: 'headset-outline' as const,
      activeIcon: 'headset' as const,
      title: 'Fan',
      description: 'Discover music and support artists',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.heading}>Join Tropiqk</Text>
          <Text style={styles.subHeading}>Choose how you want to use the app</Text>
        </View>

        <View style={styles.optionsContainer}>
          {options.map((option) => {
            const isSelected = selectedType === option.type;
            return (
              <Pressable
                key={option.type}
                style={[styles.optionCard, isSelected && styles.selectedCard]}
                onPress={() => setSelectedType(option.type)}
              >
                <View style={[styles.iconContainer, isSelected && styles.selectedIconContainer]}>
                  <Ionicons 
                    name={isSelected ? option.activeIcon : option.icon} 
                    size={32} 
                    color={isSelected ? '#06392f' : 'rgba(255,255,255,0.8)'} 
                  />
                </View>

                <View style={styles.textContainer}>
                  <Text style={[styles.title, isSelected && styles.selectedTitle]}>
                    {option.title}
                  </Text>
                  <Text style={[styles.description, isSelected && styles.selectedDescription]}>
                    {option.description}
                  </Text>
                </View>

                <View style={[styles.radioButton, isSelected && styles.selectedRadioButton]}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.footer}>
          <Pressable
            style={[styles.buttonContainer, (!selectedType || loading) && styles.disabledButton]}
            onPress={handleClicked}
            disabled={!selectedType || loading}
          >
            {(!selectedType || loading) ? (
              <View style={styles.disabledButtonContent}>
                <Text style={styles.buttonTextDisabled}>Continue</Text>
              </View>
            ) : (
              <LinearGradient
                colors={['#00b8a9', '#009d91']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientButton}
              >
                <Text style={styles.buttonText}>Continue</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </LinearGradient>
            )}
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06392f',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 40,
    alignItems: 'center',
  },
  heading: {
    fontSize: 32,
    fontFamily: FONTS.BOLD,
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  subHeading: {
    fontSize: 16,
    fontFamily: FONTS.REGULAR,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
  },
  optionsContainer: {
    gap: 20,
    marginTop: 40,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  selectedCard: {
    backgroundColor: 'rgba(0, 184, 169, 0.1)',
    borderColor: '#00b8a9',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  selectedIconContainer: {
    backgroundColor: '#00b8a9',
  },
  textContainer: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 20,
    fontFamily: FONTS.SEMIBOLD,
    color: '#FFF',
    marginBottom: 4,
  },
  selectedTitle: {
    color: '#00b8a9',
  },
  description: {
    fontSize: 14,
    fontFamily: FONTS.REGULAR,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 20,
  },
  selectedDescription: {
    color: 'rgba(255,255,255,0.9)',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadioButton: {
    borderColor: '#00b8a9',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#00b8a9',
  },
  footer: {
    marginBottom: 20,
  },
  buttonContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#00b8a9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  disabledButton: {
    shadowOpacity: 0,
    elevation: 0,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  disabledButtonContent: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 8,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: FONTS.BOLD,
    color: '#FFF',
  },
  buttonTextDisabled: {
    fontSize: 18,
    fontFamily: FONTS.BOLD,
    color: 'rgba(255,255,255,0.3)',
  },
});

