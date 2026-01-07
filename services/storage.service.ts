import { supabase } from './client';

class StorageService {
  /**
   * Upload file to bucket
   * @param {string} bucket - Bucket name
   * @param {string} path - File path
   * @param {File} file - File to upload
   */
  async uploadFile(bucket:string, path:string, file:File) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) throw error;
    return data;
  }

  /**
   * Upload avatar image
   * @param {string} userId
   * @param {File} file
   */
  async uploadAvatar(userId:string, file:File) {
    const fileExt = file.name.split('.').pop();
    const filePath = `avatars/${userId}.${fileExt}`;
    
    const { data, error } = await supabase.storage
      .from('avatars')
      .upload(filePath, file, { upsert: true });

    if (error) throw error;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    return publicUrl;
  }

  /**
   * Get public URL for file
   * @param {string} bucket
   * @param {string} path
   */
  getPublicUrl(bucket:string, path:string) {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);

    return data.publicUrl;
  }

  /**
   * Delete file
   * @param {string} bucket
   * @param {string} path
   */
  async deleteFile(bucket:string, path:string) {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);

    if (error) throw error;
  }

  /**
   * List files in bucket
   * @param {string} bucket
   * @param {string} folder
   */
  async listFiles(bucket:string, folder = '') {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(folder);

    if (error) throw error;
    return data;
  }
}

export default new StorageService();