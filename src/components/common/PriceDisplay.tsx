import { formatVND } from '../../data/mockData';

interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  discount?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function PriceDisplay({
  price,
  originalPrice,
  discount,
  size = 'md',
}: PriceDisplayProps) {
  const priceSize =
    size === 'lg'
      ? 'text-xl font-bold'
      : size === 'sm'
      ? 'text-sm font-bold'
      : 'text-[15px] font-bold';

  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 tabular-nums">
      <span className={`${priceSize} text-blue-700`}>{formatVND(price)}</span>
      {originalPrice && originalPrice > price && (
        <span className="text-xs text-slate-400 line-through">
          {formatVND(originalPrice)}
        </span>
      )}
      {discount && discount > 0 && size === 'lg' && (
        <span className="text-xs font-semibold text-red-600">-{discount}%</span>
      )}
    </div>
  );
}
