import { SupaBase } from "./supabseClient";

class Profile {
  constructor() {
    this.SupaBase = SupaBase;
  }

  async CreateProfile(info) {
    try {
      const { data, error } = await this.SupaBase
        .from('profile')
        .insert(info);
      if (error) throw error;
      return data;
    } catch (error) {
      console.error("CreateProfile error:", error.message);
      throw error;
    }
  }

  async GetProfile(id) {
    try {
      const { data, error } = await this.SupaBase
        .from('profile')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      return data;
    } catch (error) {
      console.error("GetProfile error:", error.message);
      throw error;
    }
  }

  async UpdateProfile(user_id, info) {
    try {
      const { data, error } = await this.SupaBase
        .from('profile')
        .update(info)
        .eq('id', user_id)
        .select();
      if (error) throw error;
      return data;
    } catch (error) {
      console.error("UpdateProfile error:", error.message);
      throw error;
    }
  }

  async Avatar(userId, file) {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}-${Date.now()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      const { error: uploadError } = await this.SupaBase.storage
        .from('App')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = this.SupaBase.storage
        .from('App')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error("Avatar error:", error.message);
      throw error;
    }
  }

  async getAvatarUrl(filePath) {
    try {
      const { data } = this.SupaBase.storage
        .from('App')
        .getPublicUrl(filePath);
      return data.publicUrl;
    } catch (error) {
      console.error("Error getting avatar URL:", error.message);
      return null;
    }
  }

 async DeleteProfile(id) {
    if (!id || id === "undefined") {
        console.error("DeleteProfile aborted: No valid ID provided");
        return;
    }

    try {
        const { data, error } = await this.SupaBase
            .from('profile')
            .delete()
            .eq('id', id);
        if (error) throw error;
        return data;
    } catch (error) {
        console.error("DeleteProfile error:", error.message);
        throw error;
    }
}
}

const ProfileService = new Profile();
export default ProfileService;