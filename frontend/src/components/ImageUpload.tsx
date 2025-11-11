import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { uploadPropertyImage } from '@/lib/storage';
import { X, Upload, Image as ImageIcon, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageUploadProps {
  onImageUpload: (url: string) => void;
  onImageRemove: () => void;
  currentImage?: string;
  disabled?: boolean;
  userId: string;
}

export const ImageUpload = ({
  onImageUpload,
  onImageRemove,
  currentImage,
  disabled = false,
  userId,
}: ImageUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Create local preview
    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);

    // Upload to Supabase
    setUploading(true);
    const { url, error } = await uploadPropertyImage(file, userId);

    if (error) {
      toast({
        title: 'Upload failed',
        description: error,
        variant: 'destructive',
      });
      setPreview(currentImage || null);
    } else if (url) {
      setPreview(url);
      onImageUpload(url);
      toast({
        title: 'Success',
        description: 'Image uploaded successfully',
      });
    }

    setUploading(false);

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onImageRemove();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    toast({
      title: 'Image removed',
      description: 'The image has been removed from your property',
    });
  };

  return (
    <div className="space-y-4">
      <Label>Property Image</Label>

      {/* Preview */}
      {preview && (
        <div className="relative h-64 w-full overflow-hidden rounded-lg border-2 border-muted bg-muted">
          <img
            src={preview}
            alt="Property preview"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={handleRemove}
            disabled={uploading}
            className={cn(
              'absolute right-2 top-2 rounded-full bg-red-500 p-2 text-white hover:bg-red-600',
              uploading && 'opacity-50 cursor-not-allowed'
            )}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Upload area or button */}
      {!preview ? (
        <div className="rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 text-center hover:border-muted-foreground/50 transition">
          <div className="flex flex-col items-center gap-2">
            {uploading ? (
              <>
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Uploading...</p>
              </>
            ) : (
              <>
                <ImageIcon className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium">Click to upload property image</p>
                <p className="text-xs text-muted-foreground">PNG, JPG up to 5MB</p>
              </>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            onChange={handleFileSelect}
            disabled={uploading || disabled}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-label="Upload property image"
          />
          <Input
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            onChange={handleFileSelect}
            disabled={uploading || disabled}
            className="cursor-pointer"
            ref={fileInputRef}
          />
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading || disabled}
          className="w-full"
        >
          {uploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              Change Image
            </>
          )}
        </Button>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        onChange={handleFileSelect}
        disabled={uploading || disabled}
        className="hidden"
        aria-label="Upload property image"
      />

      {/* Alternative URL input (fallback) */}
      <div className="pt-4 border-t">
        <Label htmlFor="image_url_fallback" className="text-sm text-muted-foreground">
          Or paste image URL (optional)
        </Label>
        <Input
          id="image_url_fallback"
          type="url"
          placeholder="https://example.com/image.jpg"
          onChange={(e) => {
            if (e.target.value) {
              setPreview(e.target.value);
              onImageUpload(e.target.value);
            }
          }}
          disabled={disabled}
          className="mt-2"
        />
      </div>
    </div>
  );
};
