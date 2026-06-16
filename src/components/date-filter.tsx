import { Calendar } from 'lucide-react';
import { Input } from './input';

export function DateFilter() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-semibold text-secondary tracking-wider">
          De
        </span>
        <Input type="date" icon={Calendar} className="w-full text-secondary" />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-semibold text-secondary tracking-wider">
          Até
        </span>
        <Input type="date" icon={Calendar} className="w-full text-secondary" />
      </div>
    </div>
  );
}
