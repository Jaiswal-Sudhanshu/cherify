import type { DragEvent, ChangeEvent } from 'react';
import { useCallback, useState } from 'react';
import { UploadCloud } from 'lucide-react';

interface Props {
  onImageSelect: (file: File) => void;
}

export function ImageUploader({ onImageSelect }: Props) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onImageSelect(file);
      }
    }
  }, [onImageSelect]);

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onImageSelect(e.target.files[0]);
    }
  }, [onImageSelect]);

  return (
    <div
      className={`uploader-area ${isDragging ? 'drag-active' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => document.getElementById('file-upload')?.click()}
    >
      <input
        id="file-upload"
        type="file"
        accept="image/jpeg, image/png, image/webp, image/gif"
        style={{ display: 'none' }}
        onChange={handleChange}
      />
      <UploadCloud className="uploader-icon" />
      <div className="uploader-title">Click or drag image to upload</div>
      <div className="uploader-subtitle">Supports JPG, PNG, WEBP, GIF up to 10MB</div>
    </div>
  );
}
