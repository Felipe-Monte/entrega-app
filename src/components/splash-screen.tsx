'use client';

import { useEffect, useState } from 'react';
import { Package } from 'lucide-react';

interface SplashScreenProps {
  duration?: number;
  onFinish?: () => void;
}

export function SplashScreen({ duration = 2000, onFinish }: SplashScreenProps) {
  const [destroyed, setDestroyed] = useState(false);

  useEffect(() => {
    // Timer para remover o componente do DOM após a animação CSS concluir
    const timer = setTimeout(() => {
      setDestroyed(true);
      if (onFinish) onFinish();
    }, duration + 300);

    return () => clearTimeout(timer);
  }, [duration, onFinish]);

  const handleDismiss = () => {
    setDestroyed(true);
    if (onFinish) onFinish();
  };

  if (destroyed) return null;

  return (
    <>
      <style>{`
        @keyframes splashFadeOut {
          0% {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
          }
          75% {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
          }
          100% {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
          }
        }
        .animate-splash-overlay {
          animation: splashFadeOut ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) forwards !important;
          -webkit-animation: splashFadeOut ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) forwards !important;
        }
      `}</style>
      <div
        onClick={handleDismiss}
        onTouchStart={handleDismiss}
        className="animate-splash-overlay fixed inset-0 z-999999 flex flex-col items-center justify-center bg-background text-foreground select-none cursor-pointer"
      >
        <div className="flex flex-col items-center gap-4 p-4 text-center">
          <div className="relative flex items-center justify-center">
            {/* Círculo animado ao fundo */}
            <div className="absolute size-20 rounded-2xl bg-primary/10 animate-ping" />
            
            <div className="relative bg-primary text-primary-foreground size-16 rounded-2xl flex items-center justify-center shadow-lg">
              <Package className="size-9 animate-bounce" />
            </div>
          </div>

          <div className="flex flex-col items-center text-center mt-2">
            <h1 className="text-xl font-bold tracking-tight text-primary">
              Controle de Mercadoria
            </h1>
            <p className="text-sm text-secondary font-medium mt-1">
              Gerenciador de Entregas
            </p>
          </div>

        </div>
      </div>
    </>
  );
}
