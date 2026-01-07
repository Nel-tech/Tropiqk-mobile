// hooks/useAuthGuard.ts
import { useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'expo-router';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useAppDispatch } from './useAppDispatch';
import { initializeAuth } from '@/store/authSlice';
import { storage } from '@/utils/storage';
import artistService from '@/services/artist/artist.service';
import profileService from '@/services/profile.service';
import * as Linking from 'expo-linking';
import { supabase } from '@/utils/supabase';

/* ───────────────── OAuth Completion ───────────────── */
async function completeOAuth() {
  const initialUrl = await Linking.getInitialURL();

  if (initialUrl) {
    const { error } = await supabase.auth.exchangeCodeForSession(initialUrl);
    if (error) throw error;
    return;
  }

  // Fallback listener (Android / cold start)
  return new Promise<void>((resolve, reject) => {
    const sub = Linking.addEventListener('url', async ({ url }) => {
      try {
        const { error } = await supabase.auth.exchangeCodeForSession(url);
        if (error) throw error;
        sub.remove();
        resolve();
      } catch (err) {
        sub.remove();
        reject(err);
      }
    });
  });
}

/* ───────────────── Auth Guard ───────────────── */
export const useAuthGuard = (isCallbackScreen = false) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const { user, profile, loading } = useAppSelector((state) => state.auth);
  const hasNavigated = useRef(false);

  useEffect(() => {
    if (hasNavigated.current) return;

    if (isCallbackScreen) {
      handleCallback();
    } else if (!loading) {
      handleRegularGuard();
    }
  }, [user, profile, loading, isCallbackScreen]);

  /* ───────── CALLBACK SCREEN LOGIC ───────── */
  async function handleCallback() {
    try {
      console.log('🔄 OAuth callback started');

      await completeOAuth();

      const result = await dispatch(initializeAuth()).unwrap();

      if (!result.user) {
        hasNavigated.current = true;
        router.replace('/auth/login');
        return;
      }

      // Existing artist
      if (result.profile?.is_artist && result.profile?.artists) {
        hasNavigated.current = true;
        router.replace('/(artist)/dashboard');
        return;
      }

      // New user
      const role = await storage.getUserRole();

      if (role === 'Artist') {
        await artistService.createArtist(result.user.id, {
          name:
            result.user.user_metadata?.full_name ||
            result.user.email?.split('@')[0] ||
            'New Artist',
          bio: '',
          genres: [],
        });

        await profileService.setAsArtist(result.user.id);
        await dispatch(initializeAuth()).unwrap();

        hasNavigated.current = true;
        router.replace('/(artist)/claim-profile');
      } else {
        hasNavigated.current = true;
        router.replace('/(fan)/home');
      }

      await storage.clearUserRole();
    } catch (err) {
      console.error('💥 OAuth callback failed:', err);
      hasNavigated.current = true;
      router.replace('/auth/login');
    }
  }

  /* ───────── REGULAR APP GUARD ───────── */
  function handleRegularGuard() {
    // Never redirect inside auth routes
    if (pathname.startsWith('/auth')) return;

    try {
      if (!user) {
        hasNavigated.current = true;
        router.replace('/auth/login');
        return;
      }

      if (profile?.is_artist === true) {
        hasNavigated.current = true;
        router.replace('/(artist)/dashboard');
        return;
      }

      if (profile?.is_artist === false) {
        hasNavigated.current = true;
        router.replace('/(fan)/home');
        return;
      }

      // User exists but profile missing → refetch once
      if (user && !profile) {
        dispatch(initializeAuth());
      }
    } catch (err) {
      console.error('💥 Guard error:', err);
      hasNavigated.current = true;
      router.replace('/auth/login');
    }
  }

  return { isLoading: loading };
};
