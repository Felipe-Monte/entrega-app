"use client";

import { useEffect, useState } from 'react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BottomSheet({ isOpen, onClose }: BottomSheetProps) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const animTimeout = setTimeout(() => {
        setAnimate(true);
      }, 10);
      document.body.style.overflow = 'hidden';
      return () => clearTimeout(animTimeout);
    } else {
      setAnimate(false);
      const renderTimeout = setTimeout(() => {
        setShouldRender(false);
      }, 300);
      document.body.style.overflow = '';
      return () => clearTimeout(renderTimeout);
    }
  }, [isOpen]);

  // Clean up body overflow when unmounted
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/45 transition-opacity duration-300 ease-out ${
          animate ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Sheet panel */}
      <div
        className={`relative w-full max-w-md bg-background rounded-t-3xl shadow-2xl z-10 transition-transform duration-300 ease-out transform border-t border-border ${
          animate ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ height: '35vh' }}
      >
        {/* Drag Indicator Handle */}
        <div className="flex justify-center pt-3 pb-6">
          <button 
            type="button" 
            className="w-12 h-1.5 bg-secondary/20 rounded-full hover:bg-secondary/40 transition-colors cursor-pointer focus:outline-none" 
            onClick={onClose}
            aria-label="Fechar"
          />
        </div>

        {/* Content area */}
        <div className="px-6 pb-6 flex flex-col items-center justify-center">
          {/* Intentionally empty for now */}
        </div>
      </div>
    </div>
  );
}
