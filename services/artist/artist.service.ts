// services/artist/artist.service.ts
import { supabase } from '../../utils/supabase';

type ArtistFilters = {
  verified?: boolean;
  genres?: string[];
};

class ArtistService {
  /** Get artist by primary key (UUID) */
  async getArtist(artistId: string) {
    const { data, error } = await supabase
      .from('artists')
      .select('*, profiles(email, full_name, avatar_url)')
      .eq('id', artistId)
      .single();

    if (error) throw error;
    return data;
  }

  /** Get all artists with optional filters */
  async getAllArtists(filters: ArtistFilters = {}) {
    let query = supabase
      .from('artists')
      .select('*, profiles(email, full_name, avatar_url)');

    if (filters.verified !== undefined) {
      query = query.eq('verified', filters.verified);
    }
    if (filters.genres && filters.genres.length > 0) {
      query = query.contains('genres', filters.genres);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  /** Create new artist profile (called during claim) */
  async createArtist(userId: string, artistData: any) {
    const { data, error } = await supabase
      .from('artists')
      .insert({
        user_id: userId,
        ...artistData,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /** Update existing artist profile */
  async updateArtist(artistId: string, updates: any) {
    const { data, error } = await supabase
      .from('artists')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', artistId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /** Delete artist profile */
  async deleteArtist(artistId: string) {
    const { error } = await supabase.from('artists').delete().eq('id', artistId);
    if (error) throw error;
  }

  /** Search artists by name */
  async searchArtists(searchTerm: string) {
    const { data, error } = await supabase
      .from('artists')
      .select('*, profiles(email, full_name, avatar_url)')
      .ilike('name', `%${searchTerm}%`);

    if (error) throw error;
    return data;
  }

  /** Get artists by genre */
  async getArtistsByGenre(genre: string) {
    const { data, error } = await supabase
      .from('artists')
      .select('*, profiles(email, full_name, avatar_url)')
      .contains('genres', [genre]);

    if (error) throw error;
    return data;
  }
}

export default new ArtistService();