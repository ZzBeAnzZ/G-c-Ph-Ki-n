import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, SearchX } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { Header } from '../components/common/Header';
import { ProductGridSkeleton } from '../components/common/LoadingSkeleton';
import { ProductCard } from '../components/common/ProductCard';
import { SearchBar } from '../components/common/SearchBar';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/mockData';
import { CategoryName, SortOption } from '../types';

interface ProductListScreenProps {
  initialCategory?: CategoryName | 'Tất cả';
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'price_asc', label: 'Giá thấp đến cao' },
  { value: 'price_desc', label: 'Giá cao đến thấp' },
  { value: 'best_selling', label: 'Bán chạy' },
  { value: 'top_rated', label: 'Đánh giá cao' },
];

export function ProductListScreen({ initialCategory = 'Tất cả' }: ProductListScreenProps) {
  const { products } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryName | 'Tất cả'>(
    initialCategory
  );
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const handleCategoryChange = (cat: CategoryName | 'Tất cả') => {
    setSelectedCategory(cat);
    setLoading(true);
    setTimeout(() => setLoading(false), 150);
  };

  const handleSortChange = (nextSort: SortOption) => {
    setSortBy(nextSort);
    setLoading(true);
    setTimeout(() => setLoading(false), 150);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat = selectedCategory === 'Tất cả' || p.category === selectedCategory;
      const matchQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price_asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'best_selling':
        sorted.sort((a, b) => b.sold - a.sold);
        break;
      case 'top_rated':
        sorted.sort((a, b) => b.rating - a.rating || b.sold - a.sold);
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
    }
    return sorted;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const filterTabs: (CategoryName | 'Tất cả')[] = [
    'Tất cả',
    ...CATEGORIES.map((c) => c.name),
  ];

  return (
    <div className="pb-24">
      <Header mode="home" />

      <main className="max-w-5xl mx-auto px-4 pt-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="font-display text-lg font-bold text-slate-900">
            Tất cả sản phẩm
          </h1>
          <div className="w-full sm:w-72">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Tìm kiếm sản phẩm..."
            />
          </div>
        </div>

        {/* Bộ lọc danh mục */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {filterTabs.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Sắp xếp & số lượng */}
        <div className="flex items-center justify-between gap-3 py-1">
          <span className="text-xs text-slate-500 tabular-nums">
            Hiển thị <strong className="text-slate-800">{filteredProducts.length}</strong> sản phẩm
          </span>
          <div className="inline-flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <label htmlFor="sort-select" className="sr-only">
              Sắp xếp theo
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="h-9 pl-2.5 pr-7 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Lưới sản phẩm 2 cột trên mobile */}
        {loading ? (
          <ProductGridSkeleton count={6} />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            icon={<SearchX className="w-7 h-7" />}
            title="Không tìm thấy sản phẩm phù hợp."
            description="Thử chọn danh mục khác hoặc xóa từ khóa tìm kiếm hiện tại."
            actionLabel="Xem tất cả sản phẩm"
            onAction={() => {
              setSearchQuery('');
              setSelectedCategory('Tất cả');
            }}
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
