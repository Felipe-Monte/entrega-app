import { Calendar, Package, Search } from 'lucide-react';
import { Input } from './input';

export function Header() {
  return (
    <div className="sticky top-0 z-50 bg-background flex flex-col border-b border-border">
      <header className="px-4 py-3 flex items-center gap-3 border-b border-border bg-background">
        <div className="bg-primary size-9 rounded-lg flex items-center justify-center shadow-sm">
          <Package className="text-primary-foreground size-5" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-base font-semibold tracking-tight text-primary leading-tight">
            Controle de Mercadoria
          </h1>
          <p className="text-secondary text-xs font-medium">
            Gerenciador de Entregas
          </p>
        </div>
      </header>

      <div className="px-4 py-3 bg-background flex flex-col gap-3">
        <Input icon={Search} placeholder="Buscar por remetente..." />

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold text-secondary tracking-wider">
              De
            </span>
            <Input
              type="date"
              icon={Calendar}
              className="w-full text-secondary"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold text-secondary  tracking-wider">
              Até
            </span>
            <Input
              type="date"
              icon={Calendar}
              className="w-full text-secondary"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
