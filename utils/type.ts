import { User } from '@supabase/supabase-js';


export type Profile = {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  is_artist: boolean;
  artists?: Artist | null;  
  created_at?: string;
  updated_at?: string;
};

export type Artist = {
  id: string;
  user_id: string;
  name: string;
  bio?: string;
  genres?: string[];
  spotify_artist_id?: string;
  image_url?: string;
  spotify_url?: string;
  verified?: boolean;
  followers?: number;
};

export interface AuthState {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  error: string | null;
}

export interface ArtistCredentials {
  artistName: string;
  bio: string;
  genres: string[];
}

export interface RootState {
  auth: AuthState;
}