import { Check, Trash2 } from 'lucide-react';
import { formatVND } from '../../data/mockData';
import { CartItem as CartItemType, Product } from '../../types';
import { ProductVisual } from './ProductVisual';
import { QuantitySelector } from './QuantitySelector';

interface CartItemRowProps {
  item: CartItemType;
  product: Product;
  onToggleSelect: () => void;
  onChangeQuantity: (q: number) => void;
  onRemove: () => void;
  onOpenProduct: () => void;
}

export function CartItemRow({
  item,
  product,
  onToggleSelect,
  onChangeQuantity,
  onRemove,
  onOpenProduct,
}: CartItemRowProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-start gap-3">
      <button
        type="button"
        onClick={onToggleSelect}
        aria-label={item.selected ? 'Bỏ chọn sản phẩm' : 'Chọn sản phẩm'}
        className={`mt-6 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
          item.selected
            ? 'bg-blue-600 border-blue-600 text-white'
            : 'bg-white border-slate-300 text-transparent'
        }`}
      >
        <Check className="w-3.5 h-3.5" strokeWidth={3} />
      </button>

      <button
        type="button"
        onClick={onOpenProduct}
        className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100 cursor-pointer"
      >
        <ProductVisual
          image={product.image}
          visualKind={product.visualKind}
          alt={product.name}
        />
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={onOpenProduct}
            className="text-left text-sm font-semibold text-slate-900 leading-snug line-clamp-2 hover:text-blue-600 cursor-pointer"
          >
            {product.name}
          </button>
          <button
            type="button"
            onClick={onRemove}
            aria-label="Xóa sản phẩm"
            className="w-8 h-8 -mt-1 -mr-1 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-500 mt-1">Phân loại: {item.variation}</p>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-blue-700 tabular-nums">
            {formatVND(product.price)}
          </span>
          <QuantitySelector
            value={item.quantity}
            onChange={onChangeQuantity}
            max={product.stock}
            compact
          />
        </div>
      </div>
    </div>
  );
}
