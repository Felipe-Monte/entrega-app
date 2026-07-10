import { CardList } from '@/components/card-list';
import { Plus } from 'lucide-react';
import { Header } from '../components/header';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto w-full pb-20">
      <Header />

      <div className="p-3">
        <CardList />
      </div>

      <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-background p-4 z-50">
        <button className="w-full bg-primary text-primary-foreground font-semibold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer">
          <Plus className="size-4" />
          Adicionar Entrega
        </button>
      </div>
    </div>
  );
}
