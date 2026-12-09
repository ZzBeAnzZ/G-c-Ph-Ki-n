import { Star } from 'lucide-react';

interface RatingDisplayProps {
  rating: number;
  sold?: number;
  formatSold?: (n: number) => string;
  size?: 'sm' | 'md';
}

export function RatingDisplay({
  rating,
  sold,
  formatSold,
  size = 'sm',
}: RatingDisplayProps) {
  const textSize = size === 'md' ? 'text-sm' : 'text-xs';
  const iconSize = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div className={`flex items-center gap-1.5 text-slate-600 tabular-nums ${textSize}`}>
      <span className="inline-flex items-center gap-1 font-medium text-slate-800">
        <Star className={`${iconSize} fill-amber-400 text-amber-400`} />
        {rating.toFixed(1)}
      </span>
      {sold !== undefined && (
        <>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="text-slate-500">
            Đã bán {formatSold ? formatSold(sold) : sold}
          </span>
        </>
      )}
    </div>
  );
}
