import { Plus } from 'lucide-react';

export function ButtonAdd() {
  return (
    <button className="w-full bg-primary text-primary-foreground font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer">
      <Plus className="size-4" />
      Adicionar Entrega
    </button>
  );
}
