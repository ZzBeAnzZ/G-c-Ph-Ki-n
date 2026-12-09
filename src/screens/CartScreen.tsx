import { useState } from 'react';
import { Check, ShoppingBag, Tag, X } from 'lucide-react';
import { CartItemRow } from '../components/common/CartItemRow';
import { EmptyState } from '../components/common/EmptyState';
import { Header } from '../components/common/Header';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { useStore } from '../context/StoreContext';
import { formatVND, VOUCHERS } from '../data/mockData';

export function CartScreen() {
  const {
    cart,
    products,
    navigate,
    toggleCartItemSelected,
    toggleSelectAllCart,
    updateCartQuantity,
    removeCartItem,
    appliedVoucherCode,
    applyVoucher,
    removeVoucher,
    cartSummary,
    showToast,
  } = useStore();

  const [voucherInput, setVoucherInput] = useState(appliedVoucherCode ?? '');
  const [voucherFeedback, setVoucherFeedback] = useState<string | null>(null);

  const allSelected = cart.length > 0 && cart.every((c) => c.selected);

  const handleApplyVoucher = () => {
    const res = applyVoucher(voucherInput);
    setVoucherFeedback(res.message);
  };

  const handleProceedCheckout = () => {
    if (cartSummary.selectedItems.length === 0) {
      showToast('Vui lòng chọn ít nhất 1 sản phẩm để thanh toán', 'error');
      return;
    }
    navigate({ name: 'checkout' });
  };

  return (
    <div className="pb-24">
      <Header mode="subpage" title={`Giỏ hàng (${cart.length})`} />

      <main className="max-w-5xl mx-auto px-4 pt-4">
        {cart.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-7 h-7" />}
            title="Giỏ hàng của bạn đang trống"
            description="Khám phá thêm ốp lưng, cáp sạc nhanh và nhiều phụ kiện chính hãng khác tại Góc Phụ Kiện."
            actionLabel="Tiếp tục mua sắm"
            onAction={() => navigate({ name: 'products', category: 'Tất cả' })}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-3">
              {/* Chọn tất cả */}
              <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleSelectAllCart(!allSelected)}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-800 cursor-pointer py-1"
                >
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                      allSelected
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-slate-300 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                  <span>Chọn tất cả ({cart.length} mặt hàng)</span>
                </button>
              </div>

              {/* Danh sách sản phẩm trong giỏ */}
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    product={product}
                    onToggleSelect={() => toggleCartItemSelected(item.id)}
                    onChangeQuantity={(q) => updateCartQuantity(item.id, q)}
                    onRemove={() => removeCartItem(item.id)}
                    onOpenProduct={() =>
                      navigate({ name: 'product_detail', productId: product.id })
                    }
                  />
                );
              })}
            </div>

            {/* Khối mã giảm giá & tổng thanh toán */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                <label
                  htmlFor="voucher-input"
                  className="text-sm font-semibold text-slate-900 flex items-center gap-1.5"
                >
                  <Tag className="w-4 h-4 text-blue-600" />
                  <span>Mã giảm giá</span>
                </label>

                <div className="flex gap-2">
                  <input
                    id="voucher-input"
                    type="text"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                    placeholder="Nhập mã giảm giá..."
                    className="flex-1 h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 uppercase"
                  />
                  <button
                    type="button"
                    onClick={handleApplyVoucher}
                    className="min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Áp dụng
                  </button>
                </div>

                {appliedVoucherCode && (
                  <div className="flex items-center justify-between text-xs bg-blue-50 text-blue-800 px-3 py-2 rounded-lg">
                    <span>
                      Đang áp dụng mã: <strong>{appliedVoucherCode}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removeVoucher();
                        setVoucherInput('');
                        setVoucherFeedback(null);
                      }}
                      aria-label="Gỡ mã giảm giá"
                      className="p-1 hover:text-red-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {voucherFeedback && !appliedVoucherCode && (
                  <p className="text-xs text-red-600">{voucherFeedback}</p>
                )}

                <div className="pt-1 flex flex-wrap gap-1.5">
                  {VOUCHERS.map((v) => (
                    <button
                      key={v.code}
                      type="button"
                      onClick={() => {
                        setVoucherInput(v.code);
                        const res = applyVoucher(v.code);
                        setVoucherFeedback(res.message);
                      }}
                      className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-blue-400 text-slate-700 font-medium cursor-pointer"
                    >
                      {v.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Tạm tính</span>
                    <span className="font-medium text-slate-900 tabular-nums">
                      {formatVND(cartSummary.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Phí vận chuyển</span>
                    <span className="font-medium text-slate-900 tabular-nums">
                      {cartSummary.subtotal === 0
                        ? '0₫'
                        : cartSummary.shippingFee === 0
                        ? 'Miễn phí'
                        : formatVND(cartSummary.shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Giảm giá</span>
                    <span className="font-medium text-emerald-700 tabular-nums">
                      -{formatVND(cartSummary.discount)}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-slate-200 flex justify-between items-baseline">
                    <span className="font-semibold text-slate-900">Tổng cộng</span>
                    <span className="text-lg font-bold text-blue-700 tabular-nums">
                      {formatVND(cartSummary.total)}
                    </span>
                  </div>
                </div>

                <PrimaryButton
                  fullWidth
                  onClick={handleProceedCheckout}
                  disabled={cartSummary.selectedItems.length === 0}
                >
                  Tiến hành thanh toán
                </PrimaryButton>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
