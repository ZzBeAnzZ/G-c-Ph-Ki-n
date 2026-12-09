import { formatVND } from '../../data/mockData';
import { Order, OrderStatus } from '../../types';
import { ProductVisual } from './ProductVisual';

interface OrderCardProps {
  order: Order;
  onViewDetail: () => void;
  onReview?: () => void;
}

export function getOrderStatusStyle(status: OrderStatus): string {
  switch (status) {
    case 'Chờ xác nhận':
      return 'text-amber-700';
    case 'Đang chuẩn bị':
      return 'text-blue-700';
    case 'Đang giao':
      return 'text-indigo-700';
    case 'Đã giao':
      return 'text-emerald-700';
    case 'Đã hủy':
      return 'text-red-600';
  }
}

export function OrderCard({ order, onViewDetail, onReview }: OrderCardProps) {
  const firstItem = order.items[0];
  const totalQuantity = order.items.reduce((sum, i) => sum + i.quantity, 0);
  const canReview =
    order.status === 'Đã giao' &&
    order.items.some((i) => !(order.reviewedProductIds ?? []).includes(i.productId));

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
        <div className="text-xs text-slate-500 tabular-nums">
          Mã đơn <span className="font-semibold text-slate-900">#{order.id}</span>
        </div>
        <span className={`text-xs font-semibold ${getOrderStatusStyle(order.status)}`}>
          {order.status}
        </span>
      </div>

      {firstItem && (
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
            <ProductVisual
              image={firstItem.image}
              visualKind={firstItem.visualKind}
              alt={firstItem.name}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">
              {firstItem.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {firstItem.variation} · SL: {totalQuantity} sản phẩm
            </p>
            {order.items.length > 1 && (
              <p className="text-xs text-slate-400 mt-0.5">
                và {order.items.length - 1} sản phẩm khác
              </p>
            )}
          </div>
        </div>
      )}

      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <div>
          <span className="text-xs text-slate-500">Tổng tiền: </span>
          <span className="text-sm font-bold text-blue-700 tabular-nums">
            {formatVND(order.total)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {canReview && onReview && (
            <button
              type="button"
              onClick={onReview}
              className="min-h-[36px] px-3 rounded-lg border border-blue-600 text-blue-600 text-xs font-semibold hover:bg-blue-50 transition-colors cursor-pointer"
            >
              Đánh giá
            </button>
          )}
          <button
            type="button"
            onClick={onViewDetail}
            className="min-h-[36px] px-3 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    </article>
  );
}
