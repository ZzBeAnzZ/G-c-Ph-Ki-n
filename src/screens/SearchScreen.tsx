import { useMemo, useState } from 'react';
import { ArrowLeft, Clock, SearchX, Trash2 } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ProductCard } from '../components/common/ProductCard';
import { SearchBar } from '../components/common/SearchBar';
import { useStore } from '../context/StoreContext';
import { SUGGESTED_SEARCH_KEYWORDS } from '../data/mockData';

export function SearchScreen() {
  const {
    goBack,
    products,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
    navigate,
  } = useStore();
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed)
    );
  }, [products, trimmed]);

  const handleSelectKeyword = (kw: string) => {
    setQuery(kw);
    addRecentSearch(kw);
  };

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-[56px] flex items-center gap-2">
          <button
            type="button"
            onClick={goBack}
            aria-label="Quay lại"
            className="min-w-[40px] min-h-[40px] -ml-2 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Tìm kiếm sản phẩm..."
              autoFocus
              onSubmit={() => {
                if (query.trim()) addRecentSearch(query.trim());
              }}
            />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-4 space-y-6">
        {!trimmed ? (
          <>
            {recentSearches.length > 0 && (
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-sm font-bold text-slate-900">
                    Tìm kiếm gần đây
                  </h2>
                  <button
                    type="button"
                    onClick={clearRecentSearches}
                    className="text-xs font-medium text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Xóa
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => handleSelectKeyword(kw)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-400 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {kw}
                    </button>
                  ))}
                </div>
              </section>
            )}

            <section className="space-y-2.5">
              <h2 className="font-display text-sm font-bold text-slate-900">
                Từ khóa gợi ý
              </h2>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_SEARCH_KEYWORDS.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => handleSelectKeyword(kw)}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-xs font-medium text-slate-800 transition-colors cursor-pointer"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : results.length === 0 ? (
          <EmptyState
            icon={<SearchX className="w-7 h-7" />}
            title="Không tìm thấy sản phẩm phù hợp."
            description="Hãy thử từ khóa ngắn gọn hơn như “ốp lưng”, “cáp sạc”, “tai nghe”."
            actionLabel="Xem tất cả sản phẩm"
            onAction={() => navigate({ name: 'products', category: 'Tất cả' })}
          />
        ) : (
          <section className="space-y-3">
            <p className="text-xs text-slate-500 tabular-nums">
              Tìm thấy <strong className="text-slate-900">{results.length}</strong> sản phẩm cho “{query.trim()}”
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
