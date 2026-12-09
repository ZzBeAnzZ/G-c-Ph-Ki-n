import React, { useMemo, useState } from 'react';
import { Package, Star, X } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { Header } from '../components/common/Header';
import { OrderCard } from '../components/common/OrderCard';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { useStore } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';

const STATUS_TABS: (OrderStatus | 'Tất cả')[] = [
  'Tất cả',
  'Chờ xác nhận',
  'Đang chuẩn bị',
  'Đang giao',
  'Đã giao',
  'Đã hủy',
];

export function OrdersScreen({
  initialStatus = 'Tất cả',
}: {
  initialStatus?: OrderStatus | 'Tất cả';
}) {
  const { orders, navigate, submitProductReview, showToast } = useStore();
  const [activeTab, setActiveTab] = useState<OrderStatus | 'Tất cả'>(initialStatus);
  const [reviewingOrder, setReviewingOrder] = useState<Order | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const filteredOrders = useMemo(() => {
    if (activeTab === 'Tất cả') return orders;
    return orders.filter((o) => o.status === activeTab);
  }, [orders, activeTab]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewingOrder) return;
    if (!reviewComment.trim()) {
      showToast('Vui lòng nhập đầy đủ thông tin', 'error');
      return;
    }
    const targetItem = reviewingOrder.items[0];
    if (targetItem) {
      submitProductReview(
        reviewingOrder.id,
        targetItem.productId,
        reviewRating,
        reviewComment
      );
    }
    setReviewingOrder(null);
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div className="pb-24">
      <Header mode="subpage" title="Đơn hàng của tôi" />

      <main className="max-w-3xl mx-auto px-4 pt-4 space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {STATUS_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={<Package className="w-7 h-7" />}
            title="Chưa có đơn hàng nào"
            description="Các đơn hàng bạn đã đặt sẽ hiển thị tại đây để tiện theo dõi trạng thái."
            actionLabel="Mua sắm ngay"
            onAction={() => navigate({ name: 'products', category: 'Tất cả' })}
          />
        ) : (
          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onViewDetail={() => navigate({ name: 'order_detail', orderId: order.id })}
                onReview={() => setReviewingOrder(order)}
              />
            ))}
          </div>
        )}
      </main>

      {reviewingOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setReviewingOrder(null)}
        >
          <form
            onSubmit={handleSubmitReview}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-t-2xl sm:rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-900">
                Đánh giá đơn #{reviewingOrder.id}
              </h3>
              <button
                type="button"
                onClick={() => setReviewingOrder(null)}
                aria-label="Đóng"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 line-clamp-1">
              Sản phẩm: {reviewingOrder.items[0]?.name}
            </p>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  className="p-1 cursor-pointer"
                  aria-label={`${star} sao`}
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= reviewRating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Chia sẻ trải nghiệm sử dụng sản phẩm của bạn..."
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
            />

            <PrimaryButton type="submit" fullWidth>
              Gửi đánh giá
            </PrimaryButton>
          </form>
        </div>
      )}
    </div>
  );
}
