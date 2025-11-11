import { supabase } from '@/integrations/supabase/client';
import { User } from '@supabase/supabase-js';

/**
 * Check if a property is favorited by the current user
 */
export const isPropertyFavorited = async (user: User | null, propertyId: string): Promise<boolean> => {
  if (!user) return false;

  try {
    const { data, error } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', user.id)
      .eq('property_id', propertyId)
      .single();

    if (error && error.code !== 'PGRST116') {
      // PGRST116 is "not found" which is expected
      console.error('Error checking favorite:', error);
      return false;
    }

    return !!data;
  } catch (error) {
    console.error('Error checking favorite:', error);
    return false;
  }
};

/**
 * Add a property to favorites
 */
export const addToFavorites = async (user: User | null, propertyId: string): Promise<{ error: any }> => {
  if (!user) {
    return { error: { message: 'You must be logged in to add favorites' } };
  }

  try {
    const { error } = await supabase
      .from('favorites')
      .insert({
        user_id: user.id,
        property_id: propertyId,
      });

    return { error };
  } catch (error: any) {
    return { error };
  }
};

/**
 * Remove a property from favorites
 */
export const removeFromFavorites = async (user: User | null, propertyId: string): Promise<{ error: any }> => {
  if (!user) {
    return { error: { message: 'You must be logged in to remove favorites' } };
  }

  try {
    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('property_id', propertyId);

    return { error };
  } catch (error: any) {
    return { error };
  }
};

/**
 * Toggle favorite status
 */
export const toggleFavorite = async (
  user: User | null,
  propertyId: string,
  isFavorited: boolean
): Promise<{ error: any }> => {
  if (isFavorited) {
    return removeFromFavorites(user, propertyId);
  } else {
    return addToFavorites(user, propertyId);
  }
};

/**
 * Get all favorite property IDs for a user
 */
export const getUserFavoriteIds = async (user: User | null): Promise<string[]> => {
  if (!user) return [];

  try {
    const { data, error } = await supabase
      .from('favorites')
      .select('property_id')
      .eq('user_id', user.id);

    if (error) {
      console.error('Error fetching favorite IDs:', error);
      return [];
    }

    return (data || []).map(fav => fav.property_id);
  } catch (error) {
    console.error('Error fetching favorite IDs:', error);
    return [];
  }
};

