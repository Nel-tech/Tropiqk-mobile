import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User } from '@supabase/supabase-js';
import authService from '@/services/auth.service';
import profileService from '@/services/profile.service';
import artistService from '@/services/artist/artist.service';
import { 
  AuthState, 
  Profile, 
  ArtistCredentials, 
  RootState 
} from '../utils/type';

// Initial state
const initialState: AuthState = {
  user: null,
  profile: null,
  loading: true,
  error: null,
};

// Async thunks
export const initializeAuth = createAsyncThunk<
  { user: User | null; profile: Profile | null },
  void,
  { rejectValue: string }
>(
  'auth/initialize',
  async (_, { rejectWithValue }) => {
    try {
      const session = await authService.getSession();
      if (session?.user) {
        const profile = await profileService.getProfile(session.user.id);
        return { user: session.user, profile };
      }
      return { user: null, profile: null };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to initialize auth'
      );
    }
  }
);

export const signInWithGoogle = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>(
  'auth/signInWithGoogle',
  async (_, { rejectWithValue }) => {
    try {
      await authService.signInWithGoogle();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to sign in with Google'
      );
    }
  }
);

export const signInWithSpotify = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>(
  'auth/signInWithSpotify',
  async (_, { rejectWithValue }) => {
    try {
      await authService.signInWithSpotify('artist');
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to sign in with Spotify'
      );
    }
  }
);

export const signOut = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>(
  'auth/signOut',
  async (_, { rejectWithValue }) => {
    try {
      await authService.signOut();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to sign out'
      );
    }
  }
);

// store/authSlice.ts (only the updated thunk + types)
export const completeArtistProfile = createAsyncThunk<
  Profile,
  {
    name: string;
    bio?: string;
    genres?: string[];
    spotify_artist_id?: string;
    image_url?: string;
    spotify_url?: string;
  },
  { state: RootState; rejectValue: string }
>(
  'auth/completeArtistProfile',
  async (artistData, { getState, dispatch, rejectWithValue }) => {
    try {
      const state = getState();
      const userId = state.auth.user?.id;
      if (!userId) return rejectWithValue('No authenticated user');

      // 1. Create artist profile
      const createdArtist = await artistService.createArtist(userId, {
        name: artistData.name,
        bio: artistData.bio,
        genres: artistData.genres || [],
        spotify_artist_id: artistData.spotify_artist_id,
        image_url: artistData.image_url,
        spotify_url: artistData.spotify_url,
      });

      // 2. Mark profile as artist
      await profileService.setAsArtist(userId);

      // 3. Refresh full profile
      const profile = await profileService.getProfile(userId);
      return profile;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to complete artist profile'
      );
    }
  }
);
// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    setProfile: (state, action: PayloadAction<Profile | null>) => {
      state.profile = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Initialize
      .addCase(initializeAuth.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.profile = action.payload.profile;
        state.loading = false;
        state.error = null;
      })
      .addCase(initializeAuth.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'An error occurred';
      })
      // Sign in with Google
      .addCase(signInWithGoogle.rejected, (state, action) => {
        state.error = action.payload || 'Failed to sign in';
      })
      // Sign in with Spotify
      .addCase(signInWithSpotify.rejected, (state, action) => {
        state.error = action.payload || 'Failed to sign in';
      })
      // Sign out
      .addCase(signOut.fulfilled, (state) => {
        state.user = null;
        state.profile = null;
        state.error = null;
      })
      .addCase(signOut.rejected, (state, action) => {
        state.error = action.payload || 'Failed to sign out';
      })
      // Complete artist profile
      .addCase(completeArtistProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(completeArtistProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(completeArtistProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to complete profile';
      });
  },
});

export const { setUser, setProfile, clearError } = authSlice.actions;
export default authSlice.reducer;
