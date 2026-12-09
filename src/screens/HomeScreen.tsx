import { ArrowRight, Tag } from 'lucide-react';
import { BlogCard } from '../components/common/BlogCard';
import { CategoryCard } from '../components/common/CategoryCard';
import { Header } from '../components/common/Header';
import { ProductCard } from '../components/common/ProductCard';
import { useStore } from '../context/StoreContext';
import { BLOG_POSTS, CATEGORIES, HERO_BANNER_IMAGE, VOUCHERS } from '../data/mockData';

export function HomeScreen() {
  const { products, navigate, applyVoucher, appliedVoucherCode } = useStore();

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 6);
  const newProducts = products.filter((p) => p.isNew).slice(0, 6);
  const recentPosts = BLOG_POSTS.slice(0, 3);
  const mainVoucher = VOUCHERS[0];

  return (
    <div className="pb-24">
      <Header mode="home" />

      <main className="max-w-5xl mx-auto px-4 pt-4 space-y-7">
        {/* Banner chính */}
        <section className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-[16/9] sm:aspect-[21/9]">
          <img
            src={HERO_BANNER_IMAGE}
            alt="Phụ kiện điện thoại Góc Phụ Kiện"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/15 flex items-center">
            <div className="p-5 sm:p-8 max-w-md space-y-2.5">
              <p className="text-xs font-semibold text-blue-300 tracking-wide">
                Bộ sưu tập mới 2026
              </p>
              <h1 className="font-display text-xl sm:text-3xl font-bold text-white leading-tight text-balance">
                Phụ kiện chất – Giá cực tốt
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed hidden sm:block">
                Ốp lưng chống sốc, củ sạc nhanh PD và tai nghe chính hãng bảo hành 1 đổi 1.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate({ name: 'products', category: 'Tất cả' })}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Khám phá ngay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Danh mục sản phẩm */}
        <section aria-labelledby="cat-heading">
          <div className="flex items-center justify-between mb-3">
            <h2 id="cat-heading" className="font-display text-base sm:text-lg font-bold text-slate-900">
              Danh mục sản phẩm
            </h2>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-2 sm:gap-2.5">
            {CATEGORIES.map((cat) => (
              <CategoryCard
                key={cat.name}
                name={cat.name}
                onClick={() => navigate({ name: 'products', category: cat.name })}
              />
            ))}
          </div>
        </section>

        {/* Sản phẩm nổi bật */}
        <section aria-labelledby="featured-heading">
          <div className="flex items-center justify-between mb-3">
            <h2
              id="featured-heading"
              className="font-display text-base sm:text-lg font-bold text-slate-900"
            >
              Sản phẩm nổi bật
            </h2>
            <button
              type="button"
              onClick={() => navigate({ name: 'products', category: 'Tất cả' })}
              className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer py-1"
            >
              <span>Xem tất cả</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} showAddButtonText />
            ))}
          </div>
        </section>

        {/* Sản phẩm mới (cuộn ngang) */}
        <section aria-labelledby="new-heading">
          <div className="flex items-center justify-between mb-3">
            <h2 id="new-heading" className="font-display text-base sm:text-lg font-bold text-slate-900">
              Sản phẩm mới
            </h2>
            <button
              type="button"
              onClick={() => navigate({ name: 'products', category: 'Tất cả' })}
              className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer py-1"
            >
              <span>Xem thêm</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 snap-x">
            {newProducts.map((product) => (
              <div key={product.id} className="w-[168px] sm:w-[205px] shrink-0 snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* Ưu đãi hôm nay */}
        <section
          aria-labelledby="promo-heading"
          className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
              <Tag className="w-3.5 h-3.5" />
              <span>Ưu đãi hôm nay</span>
            </div>
            <h2 id="promo-heading" className="font-display text-base sm:text-lg font-bold text-slate-900">
              {mainVoucher.title} · Mã {mainVoucher.code}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {mainVoucher.description} Miễn phí giao hàng cho đơn từ 300.000₫.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                applyVoucher(mainVoucher.code);
                navigate({ name: 'cart' });
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              {appliedVoucherCode === mainVoucher.code ? 'Đã lưu mã GPK10' : 'Dùng mã ngay'}
            </button>
          </div>
        </section>

        {/* Bài viết mới */}
        <section aria-labelledby="blog-heading">
          <div className="flex items-center justify-between mb-3">
            <h2 id="blog-heading" className="font-display text-base sm:text-lg font-bold text-slate-900">
              Bài viết mới
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {recentPosts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                onClick={() => navigate({ name: 'blog_detail', postId: post.id })}
              />
            ))}
          </div>
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => navigate({ name: 'blog' })}
              className="min-h-[42px] px-5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
            >
              Xem tất cả bài viết
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
