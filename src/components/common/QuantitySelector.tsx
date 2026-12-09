import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  compact?: boolean;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  compact = false,
}: QuantitySelectorProps) {
  const btnDim = compact ? 'w-8 h-8' : 'w-10 h-10';
  const valWidth = compact ? 'w-8 text-xs' : 'w-10 text-sm';

  return (
    <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Giảm số lượng"
        className={`${btnDim} flex items-center justify-center text-slate-700 hover:bg-slate-50 active:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer`}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span
        className={`${valWidth} text-center font-semibold text-slate-900 tabular-nums select-none`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Tăng số lượng"
        className={`${btnDim} flex items-center justify-center text-slate-700 hover:bg-slate-50 active:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer`}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
