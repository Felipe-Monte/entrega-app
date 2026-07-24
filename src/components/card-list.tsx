import { ArrowRight, Calendar, Clock, MapPin, Package, Route } from 'lucide-react';
import Link from 'next/link';

interface CardListProps {
  id: string;
  mes?: string;
}

export function CardList({ id, mes = '06' }: CardListProps) {
  return (
    <div className="flex flex-col gap-3">
      <Link
        href={`/detalhes/${id}`}
        className="flex items-center justify-between p-4 bg-background border border-border rounded-xl shadow-sm hover:border-secondary transition-all duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-lg bg-neutral-100 text-primary shadow-sm">
            <Package className="size-5" />
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-semibold text-sm text-primary">
              Felipe Monte
            </span>

            <div className="flex items-center gap-3 text-xs text-secondary">
              <div className="flex items-center gap-1">
                <Calendar className="size-3.5 text-secondary/70" />
                <span>17/06</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="size-3.5 text-secondary/70" />
                <span>10:26</span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-xs text-secondary">
              <MapPin className="size-3.5 text-secondary" />
              <span>Mossoró</span>
              <ArrowRight className="size-3 text-secondary/60" />
              <span>Natal RN</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-1 text-xs text-secondary/80">
            <Route className="size-3.5 text-secondary/50" />
            <span>Rota do Mês: {mes}</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-secondary/10 text-secondary border border-border">
            <Clock className="size-3.5" />
            <span>Pendente</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
