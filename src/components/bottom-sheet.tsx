"use client";

import { useEffect, useState } from 'react';
import { Input } from './input';
import { User, MapPin, Calendar } from 'lucide-react';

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
      >
        {/* Drag Indicator Handle */}
        <div className="flex justify-center pt-3 pb-5">
          <button 
            type="button" 
            className="w-12 h-1.5 bg-secondary/20 rounded-full hover:bg-secondary/40 transition-colors cursor-pointer focus:outline-none" 
            onClick={onClose}
            aria-label="Fechar"
          />
        </div>

        {/* Content area */}
        <div className="px-6 pb-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1 mb-1">
            <h2 className="text-base font-bold text-primary">Nova Entrega</h2>
            <p className="text-xs text-secondary">Preencha os dados abaixo para cadastrar a mercadoria.</p>
          </div>

          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-secondary">Remetente</label>
              <Input icon={User} placeholder="Ex: Felipe Monte" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-secondary">Origem</label>
                <Input icon={MapPin} placeholder="Ex: Mossoró" />
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-secondary">Destino</label>
                <Input icon={MapPin} placeholder="Ex: Natal" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-secondary">Mercadoria referente ao mês</label>
              <Input 
                type="number" 
                min={1} 
                max={12} 
                icon={Calendar} 
                placeholder="Ex: 6" 
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full bg-primary text-primary-foreground font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform duration-100"
            >
              Criar Entrega
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
