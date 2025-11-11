-- Supabase Storage bucket setup for property images
-- Run this migration or manually create the bucket in Supabase dashboard

-- Create the storage bucket (if it doesn't exist)
-- Note: This should be done via Supabase dashboard > Storage > New Bucket
-- OR use the Supabase CLI:
-- supabase storage create-bucket property-images --public

-- Bucket settings:
-- Name: property-images
-- Public: Yes (to serve images publicly)
-- Allowed MIME types: image/*, image/jpeg, image/png, image/webp, image/gif
-- Max upload size: 5MB (enforced by client-side validation)

-- Optional: Create an RLS policy to allow users to upload/delete their own images
-- This policy allows authenticated users to upload files and manage their own
-- (assuming userId is part of the storage path)

-- For this project, ensure:
-- 1. The bucket "property-images" is publicly readable
-- 2. Authenticated users can upload to their own folders (userId/)
-- 3. Users can delete their own files (optional)
