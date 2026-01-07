// app/_layout.tsx
import { Stack, SplashScreen } from "expo-router";
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import AppLoading from 'expo-app-loading';
import { useEffect } from "react";
import { Provider } from 'react-redux';
import { store } from "../utils/store";
import { useAuthGuard } from '@/hooks/useAuthGuard';

SplashScreen.preventAutoHideAsync();

function AppRoot() {
  // 🔐 GLOBAL AUTH GUARD
  useAuthGuard(false);

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return <AppLoading />;

  return (
    <Provider store={store}>
      <AppRoot />
    </Provider>
  );
}
