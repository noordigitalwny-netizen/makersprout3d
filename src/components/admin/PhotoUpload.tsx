// src/components/admin/PhotoUpload.tsx
// Pick a photo (phone camera/library or computer), shrink it in the browser,
// upload it to the Supabase "products" storage bucket and return its public URL.
'use client';
import { useRef, useState } from 'react';
import { Camera, Loader, Trash2, RefreshCw, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const BUCKET = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || 'products';
const MAX_SIDE = 1600; // px, longest edge after resizing
const QUALITY = 0.85;

interface PhotoUploadProps {
  value: string;
  onChange: (url: string) => void;
}

/** Resize to MAX_SIDE and re-encode as WebP (JPEG if the browser can't). */
async function shrink(file: File): Promise<{ blob: Blob; ext: string }> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return { blob: file, ext: file.name.split('.').pop()?.toLowerCase() || 'jpg' };

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const toBlob = (type: string) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, QUALITY));
  const webp = await toBlob('image/webp');
  if (webp && webp.type === 'image/webp') return { blob: webp, ext: 'webp' };
  const jpeg = await toBlob('image/jpeg');
  return { blob: jpeg ?? file, ext: 'jpg' };
}

export default function PhotoUpload({ value, onChange }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError(null);

    if (!file.type.startsWith('image/')) {
      setError('That file is not a photo. Choose a JPG, PNG, WebP or HEIC image.');
      return;
    }

    setUploading(true);
    try {
      const { blob, ext } = await shrink(file);
      const path = `products/${crypto.randomUUID()}.${ext}`;
      const supabase = createClient();
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, blob, { contentType: blob.type || file.type, cacheControl: '31536000' });

      if (uploadError) {
        setError(
          uploadError.message.toLowerCase().includes('row-level security')
            ? 'Upload blocked. Sign in with the admin account (makersprout3d@gmail.com) to add photos.'
            : `Upload failed: ${uploadError.message}`
        );
        return;
      }

      const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
      onChange(data.publicUrl);
    } catch (e) {
      setError(`Upload failed: ${e instanceof Error ? e.message : 'unknown error'}`);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        id="product-photo-input"
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {value ? (
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Product photo preview"
            className="h-24 w-24 shrink-0 rounded-xl border border-gray-700 bg-gray-800 object-cover"
          />
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-xl bg-gray-800 px-4 py-2.5 text-sm font-semibold text-gray-100 hover:bg-gray-700 disabled:opacity-50"
            >
              {uploading ? <Loader className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              {uploading ? 'Uploading…' : 'Replace photo'}
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-gray-400 hover:text-secondary-400 disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" />
              Remove photo
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-700 bg-gray-800/50 px-4 py-7 text-gray-300 transition-colors hover:border-primary-500 hover:text-white disabled:opacity-60"
        >
          {uploading ? <Loader className="h-7 w-7 animate-spin" /> : <Camera className="h-7 w-7" />}
          <span className="text-sm font-semibold">{uploading ? 'Uploading…' : 'Upload photo'}</span>
          {!uploading && (
            <span className="text-xs text-gray-500">Take a photo or pick one from your library</span>
          )}
        </button>
      )}

      {error && (
        <p className="mt-2 flex items-start gap-1.5 text-xs text-secondary-400" role="alert">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
