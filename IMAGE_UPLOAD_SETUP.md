# Image Upload Feature Setup Guide

This project now includes a full image upload feature for property photos using Supabase Storage. Users can upload images directly when adding properties, instead of just using URLs.

## Features

- **Direct image upload** from the browser using file picker
- **Client-side validation** (file type, size limit 5MB)
- **Automatic preview** before upload
- **Fallback URL input** for external image URLs
- **Supabase Storage integration** for reliable image hosting
- **Public image URLs** for serving images globally

## Setup Instructions

### 1. Create the Storage Bucket in Supabase

You need to create a public bucket called `property-images` for storing uploaded images.

#### Option A: Via Supabase Dashboard (easiest)
1. Log in to your Supabase project
2. Go to **Storage** > **Buckets**
3. Click **New bucket**
4. Name it: `property-images`
5. Toggle **Public bucket** ON
6. Click **Create bucket**

#### Option B: Via Supabase CLI
```bash
supabase storage create-bucket property-images --public
```

### 2. (Optional) Configure Storage Policies

To restrict uploads to authenticated users only, add an RLS policy in Supabase:

**Policy Name:** `Allow authenticated users to upload their own images`

```sql
CREATE POLICY "authenticated_uploads"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    auth.role() = 'authenticated'
    AND bucket_id = 'property-images'
  );
```

### 3. Update Environment Variables (if needed)

Ensure your `.env.local` has valid Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

## Usage

### In `AddProperty` Page

When users add a new property:
1. Click the image upload area
2. Select a PNG/JPG/WebP image (max 5MB)
3. The image uploads automatically to Supabase Storage
4. A preview appears and the URL is saved with the property
5. Users can change the image before submitting the form
6. Alternatively, users can paste an external image URL in the fallback field

### Code Integration

The feature is integrated via two main files:

#### `src/lib/storage.ts`
Provides helper functions:
- `uploadPropertyImage(file, userId)` — uploads file and returns public URL
- `deletePropertyImage(imageUrl)` — deletes an image from storage
- `validateImageFile(file)` — validates file type and size

#### `src/components/ImageUpload.tsx`
A reusable React component that:
- Displays a drag-drop style upload area
- Shows a preview of the selected image
- Handles upload progress and errors
- Provides a "change image" button
- Includes a fallback URL input field

#### `src/pages/AddProperty.tsx`
Integrated the `ImageUpload` component to replace the plain URL input.

## File Structure in Storage

Images are organized in Supabase Storage as:
```
property-images/
  └── [user-id]/
      ├── [timestamp]-image1.jpg
      ├── [timestamp]-image2.png
      └── ...
```

This structure makes it easy to:
- Query a user's images
- Delete all images for a user if needed
- Manage storage quotas per user

## Limitations & Future Enhancements

- **Current**: Single image per property
- **Future**: Multiple images per property (gallery)
- **Future**: Image compression/optimization before upload
- **Future**: Crop/resize functionality

## Troubleshooting

### Images not uploading?
1. Check that the `property-images` bucket exists and is **public**
2. Verify Supabase credentials in `.env.local`
3. Check browser console for error messages
4. Ensure network connectivity

### Upload fails with "5MB exceeded"?
The client enforces a 5MB limit. Ask users to compress images before uploading, or increase the limit in `src/lib/storage.ts` (`MAX_FILE_SIZE`).

### Images showing as broken links?
1. Verify the bucket is public (readable by anyone)
2. Check that the file path in the database matches the actual storage path
3. Confirm the image URL format is correct (should start with `https://[project].supabase.co/storage/v1/object/public/property-images/...`)

## Migration Notes

If you have existing properties with only URLs, they will continue to work. The image_url field in the database accepts both:
- Direct file URLs (from Supabase Storage)
- External URLs (third-party image hosting)

## Running Locally

1. Start the frontend dev server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. Open http://localhost:8081 (or your configured port)

3. Create an account and try adding a property with an image

## API Reference

### `uploadPropertyImage(file: File, userId: string)`
Uploads a file to Supabase Storage and returns the public URL.

**Returns:** `{ url?: string; error?: string }`

```tsx
const { url, error } = await uploadPropertyImage(file, user.id);
if (error) {
  console.error('Upload failed:', error);
} else {
  console.log('Image uploaded:', url);
}
```

### `validateImageFile(file: File)`
Validates file type and size.

**Returns:** `{ valid: boolean; error?: string }`

```tsx
const { valid, error } = validateImageFile(file);
if (!valid) {
  toast({ title: 'Invalid file', description: error });
}
```

### `deletePropertyImage(imageUrl: string)`
Deletes an image from storage (optional, for future edit/delete features).

**Returns:** `{ error?: string }`

```tsx
const { error } = await deletePropertyImage(imageUrl);
if (!error) {
  console.log('Image deleted');
}
```
