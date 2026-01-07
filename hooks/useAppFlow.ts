import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';

type Screen = 'loading' | 'welcome' | 'onboarding' | 'signup-options'|'Artist-auth' | 'Fan-auth';

export const useAppFlow = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('loading');

  useEffect(() => {
    checkFirstLaunch();
  }, []);

  const checkFirstLaunch = async () => {
    const hasSeenOnboarding = await storage.getHasSeenOnboarding();
    
    if (!hasSeenOnboarding) {
      setCurrentScreen('welcome');
    } else {
      setCurrentScreen('signup-options');
    }
  };

  const checkRole = async() => {
    const userRole = await storage.getUserRole();
    if(userRole ==='Artist'){
      setCurrentScreen('Artist-auth');
    }else if(userRole === 'Fan'){    
      setCurrentScreen('Fan-auth');
    }
  };

  const goToOnboarding = () => setCurrentScreen('onboarding');
  const goToSignupOptions = async () => {
    await storage.setHasSeenOnboarding();
    setCurrentScreen('signup-options');
  };

  const goToArtistAuth = () => setCurrentScreen('Artist-auth');
  const goToFanAuth = () => setCurrentScreen('Fan-auth');

  return {
    currentScreen,
    goToOnboarding,
    goToSignupOptions,
    goToArtistAuth,
    goToFanAuth,
  };
};