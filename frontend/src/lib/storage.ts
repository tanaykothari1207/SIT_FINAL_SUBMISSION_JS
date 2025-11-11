import { supabase } from '@/integrations/supabase/client';

const BUCKET_NAME = 'property-images';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

/**
 * Validate image file
 */
export const validateImageFile = (file: File): { valid: boolean; error?: string } => {
  // Check file type
  if (!file.type.startsWith('image/')) {
    return { valid: false, error: 'File must be an image' };
  }

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: 'File size must be less than 5MB' };
  }

  return { valid: true };
};

export interface UploadResult {
  url: string;
  path: string;
}

/**
 * Upload image to Supabase Storage
 * Returns the public URL of the uploaded image
 */
export const uploadPropertyImage = async (
  file: File,
  userId: string,
): Promise<{ data?: UploadResult; error?: Error }> => {
  try {
    const fileExt = file.name.split(".").pop();
    const fileName = `${crypto.randomUUID?.() ?? Date.now().toString()}${fileExt ? `.${fileExt}` : ""}`;
    const filePath = `${userId}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

    return {
      data: {
        url: data.publicUrl,
        path: filePath,
      },
    };
  } catch (error: any) {
    return { error };
  }
};

/**
 * Delete image from Supabase Storage
 */
export const deletePropertyImage = async (imageUrl: string): Promise<{ error?: string }> => {
  try {
    // Extract file path from URL
    // URL format: https://[project].supabase.co/storage/v1/object/public/property-images/[filePath]
    const urlParts = imageUrl.split(`${BUCKET_NAME}/`);
    if (urlParts.length !== 2) {
      return { error: 'Invalid image URL' };
    }

    const filePath = urlParts[1];

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([filePath]);

    if (error) {
      console.error('Delete error:', error);
      return { error: error.message || 'Failed to delete image' };
    }

    return {};
  } catch (err: any) {
    console.error('Unexpected error deleting image:', err);
    return { error: err.message || 'An error occurred during deletion' };
  }
};

/**
 * Get multiple public URLs for images
 */
export const getPublicImageUrl = (filePath: string): string => {
  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filePath);
  return data?.publicUrl || '';
};
