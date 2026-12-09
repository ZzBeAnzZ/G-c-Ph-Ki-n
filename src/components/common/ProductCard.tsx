import { Heart, ShoppingCart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatSoldCount } from '../../data/mockData';
import { Product } from '../../types';
import { PriceDisplay } from './PriceDisplay';
import { ProductVisual } from './ProductVisual';
import { RatingDisplay } from './RatingDisplay';

interface ProductCardProps {
  product: Product;
  showAddButtonText?: boolean;
}

export function ProductCard({ product, showAddButtonText = false }: ProductCardProps) {
  const { navigate, addToCart, toggleFavorite, isFavorite } = useStore();
  const favored = isFavorite(product.id);

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors">
      <div className="relative aspect-square bg-slate-100 overflow-hidden">
        <button
          type="button"
          onClick={() => navigate({ name: 'product_detail', productId: product.id })}
          className="w-full h-full block cursor-pointer text-left"
          aria-label={product.name}
        >
          <ProductVisual
            image={product.image}
            visualKind={product.visualKind}
            alt={product.name}
            className="group-hover:scale-[1.02] transition-transform duration-200"
          />
        </button>

        {product.discount && product.discount > 0 && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-red-600 text-white text-[11px] font-bold tabular-nums pointer-events-none">
            -{product.discount}%
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          aria-label={favored ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
          className="absolute top-1.5 right-1.5 w-9 h-9 rounded-lg bg-white/90 backdrop-blur-sm border border-slate-200/70 flex items-center justify-center text-slate-600 hover:text-red-500 transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${favored ? 'fill-red-500 text-red-500' : 'text-slate-600'}`}
          />
        </button>
      </div>

      <div className="p-3 flex-1 flex flex-col justify-between gap-2">
        <div>
          <button
            type="button"
            onClick={() => navigate({ name: 'product_detail', productId: product.id })}
            className="text-left w-full cursor-pointer"
          >
            <h3 className="text-[13.5px] font-semibold text-slate-900 leading-snug line-clamp-2 min-h-[37px] hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
          </button>
          <div className="mt-1.5">
            <RatingDisplay
              rating={product.rating}
              sold={product.sold}
              formatSold={formatSoldCount}
            />
          </div>
        </div>

        <div className="pt-1 flex items-end justify-between gap-2">
          <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="sm" />
          <button
            type="button"
            onClick={() => addToCart(product.id, product.variations[0] ?? 'Mặc định', 1)}
            aria-label={`Thêm ${product.name} vào giỏ`}
            className={`shrink-0 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              showAddButtonText ? 'px-2.5 h-9 text-xs font-semibold' : 'w-9 h-9'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {showAddButtonText && <span className="whitespace-nowrap">Thêm</span>}
          </button>
        </div>
      </div>
    </article>
  );
}
