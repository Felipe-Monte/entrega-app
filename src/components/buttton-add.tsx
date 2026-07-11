import { Plus } from 'lucide-react';

interface ButtonAddProps {
  onClick?: () => void;
}

export function ButtonAdd({ onClick }: ButtonAddProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-primary text-primary-foreground font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform duration-100"
    >
      <Plus className="size-4" />
      Adicionar Entrega
    </button>
  );
}

