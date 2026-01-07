import AsyncStorage from '@react-native-async-storage/async-storage';

export const KEYS = {
  HAS_SEEN_ONBOARDING: 'hasSeenOnboarding',
  ROLE: 'role',
} as const;

export const ROLES = {
  ARTIST: 'Artist',
  FAN: 'Fan',
} as const;

export type UserRole = typeof ROLES[keyof typeof ROLES];



export const storage = {
  async getHasSeenOnboarding(): Promise<boolean> {
    const value = await AsyncStorage.getItem(KEYS.HAS_SEEN_ONBOARDING);
    return value === 'true';
  },
  
  async setHasSeenOnboarding(): Promise<void> {
    await AsyncStorage.setItem(KEYS.HAS_SEEN_ONBOARDING, 'true');
  },

  async getUserRole(): Promise<UserRole | null> {
    const value = await AsyncStorage.getItem(KEYS.ROLE);
    return (value as UserRole) || null;
  },

  async setUserRole(role: UserRole): Promise<void> {
    await AsyncStorage.setItem(KEYS.ROLE, role);
  }
};