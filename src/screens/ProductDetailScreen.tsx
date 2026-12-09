import { useEffect, useState } from 'react';
import { Check, Heart, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { Header } from '../components/common/Header';
import { PriceDisplay } from '../components/common/PriceDisplay';
import { ProductVisual } from '../components/common/ProductVisual';
import { QuantitySelector } from '../components/common/QuantitySelector';
import { RatingDisplay } from '../components/common/RatingDisplay';
import { useStore } from '../context/StoreContext';
import { formatSoldCount } from '../data/mockData';

interface ProductDetailScreenProps {
  productId: string;
}

export function ProductDetailScreen({ productId }: ProductDetailScreenProps) {
  const {
    products,
    navigate,
    addToCart,
    toggleFavorite,
    isFavorite,
    cartCount,
  } = useStore();

  const product = products.find((p) => p.id === productId);
  const [selectedVariation, setSelectedVariation] = useState(
    product?.variations[0] ?? 'Mặc định'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedVariation(product.variations[0] ?? 'Mặc định');
      setQuantity(1);
      setActiveImageIndex(0);
    }
  }, [productId, product]);

  if (!product) {
    return (
      <div className="pb-12">
        <Header mode="subpage" title="Chi tiết sản phẩm" />
        <main className="max-w-3xl mx-auto px-4 pt-8 text-center">
          <p className="text-sm text-slate-600">Không tìm thấy thông tin sản phẩm.</p>
        </main>
      </div>
    );
  }

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.image
      ? [product.image]
      : [];

  const favored = isFavorite(product.id);
  const activeImage = gallery[activeImageIndex] ?? product.image;

  const handleBuyNow = () => {
    addToCart(product.id, selectedVariation, quantity, false);
    navigate({ name: 'cart' });
  };

  return (
    <div className="pb-24">
      <Header
        mode="subpage"
        title="Chi tiết sản phẩm"
        rightAction={
          <button
            type="button"
            onClick={() => navigate({ name: 'cart' })}
            aria-label="Mở giỏ hàng"
            className="relative min-w-[42px] min-h-[42px] rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        }
      />

      <main className="max-w-5xl mx-auto px-4 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Thư viện ảnh sản phẩm */}
          <div className="md:col-span-6 space-y-3">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <ProductVisual
                image={activeImage}
                visualKind={product.visualKind}
                alt={product.name}
              />
              <button
                type="button"
                onClick={() => toggleFavorite(product.id)}
                aria-label={favored ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
                className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-white/90 border border-slate-200 flex items-center justify-center cursor-pointer hover:text-red-500"
              >
                <Heart
                  className={`w-5 h-5 ${
                    favored ? 'fill-red-500 text-red-500' : 'text-slate-600'
                  }`}
                />
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer ${
                      activeImageIndex === idx ? 'border-blue-600' : 'border-slate-200'
                    }`}
                  >
                    <ProductVisual
                      image={imgUrl}
                      visualKind={product.visualKind}
                      alt={`${product.name} ảnh ${idx + 1}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Khối thông tin mua hàng */}
          <div className="md:col-span-6 space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-medium text-blue-700">{product.category}</span>
                <span
                  className={`font-semibold ${
                    product.stock > 0 ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {product.stock > 0 ? `Còn hàng (${product.stock})` : 'Hết hàng'}
                </span>
              </div>

              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {product.name}
              </h2>

              <RatingDisplay
                rating={product.rating}
                sold={product.sold}
                formatSold={formatSoldCount}
                size="md"
              />

              <PriceDisplay
                price={product.price}
                originalPrice={product.originalPrice}
                discount={product.discount}
                size="lg"
              />

              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

              {/* Phân loại sản phẩm */}
              {product.variations.length > 0 && (
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Phân loại: <span className="text-slate-900">{selectedVariation}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variations.map((v) => {
                      const active = selectedVariation === v;
                      return (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setSelectedVariation(v)}
                          className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                            active
                              ? 'border-blue-600 bg-blue-50 text-blue-700 font-semibold'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" />}
                          {v}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Chọn số lượng */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Số lượng</span>
                <QuantitySelector
                  value={quantity}
                  onChange={setQuantity}
                  max={product.stock}
                />
              </div>

              {/* Cam kết ngắn gọn */}
              <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Bảo hành 1 đổi 1</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Giao nhanh 1–3 ngày</span>
                </div>
              </div>
            </div>

            {/* Mô tả sản phẩm */}
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2.5">
              <h3 className="font-display text-base font-bold text-slate-900">
                Mô tả sản phẩm
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sản phẩm được kiểm tra kỹ ngoại quan và dòng điện thực tế trước khi đóng gói tại Góc Phụ Kiện, hỗ trợ đổi trả miễn phí trong 7 ngày nếu có lỗi từ nhà sản xuất.
              </p>
            </section>

            {/* Thông số sản phẩm */}
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Thông số sản phẩm
              </h3>
              <dl className="divide-y divide-slate-100 text-sm">
                {product.specifications.map((spec) => (
                  <div key={spec.label} className="py-2.5 flex justify-between gap-4">
                    <dt className="text-slate-500 shrink-0">{spec.label}</dt>
                    <dd className="text-slate-900 font-medium text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Đánh giá sản phẩm */}
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Đánh giá sản phẩm ({product.reviews.length})
                </h3>
                <span className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1 tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {product.rating.toFixed(1)}/5
                </span>
              </div>

              {product.reviews.length === 0 ? (
                <p className="text-sm text-slate-500 py-2">
                  Chưa có nhận xét chi tiết cho sản phẩm này.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {product.reviews.map((rev) => (
                    <div key={rev.id} className="py-3 first:pt-1 last:pb-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {rev.author}
                        </span>
                        <span className="text-xs text-slate-400 tabular-nums">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-0.5 text-amber-500 font-semibold">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star key={idx} className="w-3 h-3 fill-amber-400 text-amber-400" />
                          ))}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Phân loại: {rev.variation}</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed pt-0.5">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Thanh hành động cố định dưới cùng */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 pb-safe">
        <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => addToCart(product.id, selectedVariation, quantity)}
            className="flex-1 min-h-[44px] px-4 rounded-xl border border-blue-600 text-blue-600 font-semibold text-sm hover:bg-blue-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            Thêm vào giỏ
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="flex-1 min-h-[44px] px-4 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Mua ngay
          </button>
        </div>
      </div>
    </div>
  );
}
