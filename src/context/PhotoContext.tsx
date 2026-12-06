import React, { createContext, useContext, useState, useEffect } from 'react';

interface PhotoContextType {
  photoUrl: string;
  isCustomPhoto: boolean;
  applyPhotoFile: (file: File) => Promise<void>;
  resetToDefault: () => void;
  openFilePicker: () => void;
}

const PhotoContext = createContext<PhotoContextType | null>(null);

const DEFAULT_PORTRAIT = "/avatar.jpg";

export const PhotoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [photoUrl, setPhotoUrl] = useState<string>(() => {
    return localStorage.getItem('aryan_original_photo') || DEFAULT_PORTRAIT;
  });
  const [isCustomPhoto, setIsCustomPhoto] = useState<boolean>(() => {
    return !!localStorage.getItem('aryan_original_photo');
  });

  // Check if /avatar.jpg exists on mount if not in localStorage
  useEffect(() => {
    if (!localStorage.getItem('aryan_original_photo')) {
      const img = new Image();
      img.src = '/avatar.jpg';
      img.onload = () => {
        setPhotoUrl('/avatar.jpg');
        setIsCustomPhoto(true);
      };
    }
  }, []);

  const applyPhotoFile = async (file: File) => {
    return new Promise<void>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const dataUrl = e.target?.result as string;
        if (!dataUrl) return reject(new Error("Failed to read image file"));

        // 1. Update State
        setPhotoUrl(dataUrl);
        setIsCustomPhoto(true);

        // 2. Persist locally
        try {
          localStorage.setItem('aryan_original_photo', dataUrl);
        } catch {
          // If quota exceeded, just use state
        }

        // 3. Save to backend / public directory
        try {
          await fetch('/api/save-photo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dataUrl })
          });
        } catch {
          // Ignore network errors in preview
        }

        resolve();
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  };

  const resetToDefault = () => {
    localStorage.removeItem('aryan_original_photo');
    setPhotoUrl(DEFAULT_PORTRAIT);
    setIsCustomPhoto(false);
  };

  const openFilePicker = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const target = e.target as HTMLInputElement;
      if (target.files && target.files[0]) {
        applyPhotoFile(target.files[0]);
      }
    };
    input.click();
  };

  // Global Drag & Drop handler for convenience
  useEffect(() => {
    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        if (file.type.startsWith('image/')) {
          applyPhotoFile(file);
        }
      }
    };

    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('drop', handleDrop);

    return () => {
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('drop', handleDrop);
    };
  }, []);

  return (
    <PhotoContext.Provider
      value={{
        photoUrl,
        isCustomPhoto,
        applyPhotoFile,
        resetToDefault,
        openFilePicker
      }}
    >
      {children}
    </PhotoContext.Provider>
  );
};

export const useAryanPhoto = () => {
  const context = useContext(PhotoContext);
  if (!context) {
    throw new Error('useAryanPhoto must be used within a PhotoProvider');
  }
  return context;
};
