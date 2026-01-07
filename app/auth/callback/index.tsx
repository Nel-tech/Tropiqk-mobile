// app/auth/callback.tsx
import { View, Text, ActivityIndicator } from 'react-native';
import { useAuthGuard } from '@/hooks/useAuthGuard';

export default function CallbackScreen() {
  useAuthGuard(true); 

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <ActivityIndicator size="large" color="#1DB954" />
      <Text style={{ marginTop: 16, fontSize: 16 }}>
        Signing you in…
      </Text>
    </View>
  );
}
