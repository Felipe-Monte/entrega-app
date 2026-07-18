'use client';

import { Camera, CheckCircle2, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';

interface PhotoUploadProps {
  placeholder?: string;
}

export function PhotoUpload({
  placeholder = 'Tirar foto de saída',
}: PhotoUploadProps) {
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <input
        type="file"
        accept="image/*"
        capture="environment" // triggers device camera directly on mobile
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        id="photo-upload-input"
      />

      {!image ? (
        <label
          htmlFor="photo-upload-input"
          className="flex flex-col items-center justify-center gap-2.5 w-full p-6 border-2 border-dashed border-border rounded-xl bg-secondary/5 hover:bg-secondary/10 hover:border-secondary transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-center size-10 rounded-full bg-background border border-border group-hover:border-secondary shadow-sm transition-all">
            <Camera className="size-5 text-secondary group-hover:text-primary transition-all" />
          </div>
          <span className="text-xs font-semibold text-secondary group-hover:text-primary transition-all">
            {placeholder}
          </span>
        </label>
      ) : (
        <div className="relative rounded-xl overflow-hidden border border-border bg-background shadow-sm group">
          <img
            src={image}
            alt="Foto de saída"
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <label
              htmlFor="photo-upload-input"
              className="flex items-center justify-center size-10 bg-background rounded-full hover:scale-105 transition-transform cursor-pointer shadow-md text-primary"
              title="Tirar outra foto"
            >
              <Camera className="size-5" />
            </label>
            <button
              type="button"
              onClick={handleClear}
              className="flex items-center justify-center size-10 bg-red-600 text-white rounded-full hover:scale-105 transition-transform cursor-pointer shadow-md"
              title="Excluir foto"
            >
              <Trash2 className="size-5" />
            </button>
          </div>
          {/* Success indicator badge when hovered out */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-background/90 text-primary border border-border shadow-sm group-hover:opacity-0 transition-opacity">
            <CheckCircle2 className="size-3.5 text-green-500" />
            <span>Foto carregada</span>
          </div>
        </div>
      )}
    </div>
  );
}
