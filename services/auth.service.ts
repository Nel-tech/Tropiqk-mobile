import { supabase } from '../utils/supabase';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';


WebBrowser.maybeCompleteAuthSession();

type AuthServiceProps = {
  providers: 'google' | 'spotify';
};

class AuthService {

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  }

  async getCurrentUser() {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  }

 async signInWithOAuth(
  provider: AuthServiceProps['providers'],
  options: {
    scopes?: string;
    queryParams?: Record<string, string>;
    data?: Record<string, any>;
  } = {}
) {
  try {
    // Redirect to your callback route
    const redirectTo = Linking.createURL('callback');

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo,
        skipBrowserRedirect: true,
        scopes: options.scopes,
        queryParams: options.queryParams,
      },
    });

    if (error) throw error;
    if (!data?.url) throw new Error('No authorization URL returned');

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);

    if (result.type === 'success') {
     
      return { success: true };
    }

    throw new Error(
      result.type === 'cancel' || result.type === 'dismissed'
        ? 'Authentication cancelled'
        : 'Authentication failed'
    );
  } catch (error) {
    console.error('OAuth error:', error);
    throw error;
  }
}
  /**
   * Sign in with Google
   */
  /**
 * Sign in with Google (for artists)
 */
async signInWithGoogle() {
  return this.signInWithOAuth('google', {
    queryParams: {
      access_type: 'offline',
      prompt: 'consent',
    },
  });
}

/**
 * Sign in with Spotify (for artists)
 */
async signInWithSpotify(userType = 'artist') {
  return this.signInWithOAuth('spotify', {
    scopes: 'user-read-email user-read-private',
    data: { user_type: userType },
  });
}

  // /**
  //  * Sign in with email (for fans)
  //  * @param {string} email
  //  * @param {string} password
  //  */
  // async signInWithEmail(email: string, password: string) {
  //   const { data, error } = await supabase.auth.signInWithPassword({
  //     email,
  //     password,
  //   });
  //   if (error) throw error;
  //   return data;
  // }

  // /**
  //  * Sign up with email (for fans)
  //  * @param {string} email
  //  * @param {string} password
  //  * @param {object} metadata - User metadata
  //  */
  // async signUpWithEmail(email: string, password: string, metadata = {}) {
  //   const { data, error } = await supabase.auth.signUp({
  //     email,
  //     password,
  //     options: {
  //       data: {
  //         user_type: 'fan',
  //         ...metadata,
  //       },
  //     },
  //   });
  //   if (error) throw error;
  //   return data;
  // }

  /**
   * Sign out
   */
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  /**
   * Reset password (mobile-optimized)
   * @param {string} email
   */
  async resetPassword(email: string) {
    // Use deep link for mobile password reset
    const redirectTo = Linking.createURL('auth/reset-password');

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo,
    });
    if (error) throw error;
  }

  /**
   * Update password
   * @param {string} newPassword
   */
  async updatePassword(newPassword: string) {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    if (error) throw error;
  }

  /**
   * Subscribe to auth state changes
   * @param {function} callback
   */
  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    try {
      const session = await this.getSession();
      return !!session;
    } catch {
      return false;
    }
  }

  /**
   * Refresh session
   */
  async refreshSession() {
    const { data, error } = await supabase.auth.refreshSession();
    if (error) throw error;
    return data.session;
  }
}

export default new AuthService();