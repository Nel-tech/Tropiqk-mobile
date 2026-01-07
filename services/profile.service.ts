// services/profile.service.ts
import { supabase } from '../utils/supabase';

class ProfileService {
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*, artists(*)')  // Join with claimed artist profile
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  }

  async getCurrentProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw new Error('No authenticated user');
    return this.getProfile(user.id);
  }

  async updateProfile(userId: string, updates: any) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /** Mark user as artist after claiming profile */
  async setAsArtist(userId: string) {
    return this.updateProfile(userId, { is_artist: true });
  }

  async deleteProfile(userId: string) {
    const { error } = await supabase.from('profiles').delete().eq('id', userId);
    if (error) throw error;
  }
}

export default new ProfileService();