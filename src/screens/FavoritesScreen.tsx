import { Heart } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { Header } from '../components/common/Header';
import { ProductCard } from '../components/common/ProductCard';
import { useStore } from '../context/StoreContext';

export function FavoritesScreen() {
  const { products, favorites, navigate } = useStore();
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="pb-24">
      <Header mode="subpage" title={`Sản phẩm yêu thích (${favoriteProducts.length})`} />

      <main className="max-w-5xl mx-auto px-4 pt-4">
        {favoriteProducts.length === 0 ? (
          <EmptyState
            icon={<Heart className="w-7 h-7" />}
            title="Chưa có sản phẩm yêu thích"
            description="Nhấn vào biểu tượng trái tim trên sản phẩm để lưu lại và xem nhanh bất cứ lúc nào."
            actionLabel="Khám phá sản phẩm"
            onAction={() => navigate({ name: 'products', category: 'Tất cả' })}
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} showAddButtonText />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
