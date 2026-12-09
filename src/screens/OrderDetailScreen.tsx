import { CheckCircle2, MapPin, Package, Truck, XCircle } from 'lucide-react';
import { Header } from '../components/common/Header';
import { getOrderStatusStyle } from '../components/common/OrderCard';
import { ProductVisual } from '../components/common/ProductVisual';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../data/mockData';
import { OrderStatus } from '../types';

const TIMELINE_STEPS: OrderStatus[] = [
  'Chờ xác nhận',
  'Đang chuẩn bị',
  'Đang giao',
  'Đã giao',
];

export function OrderDetailScreen({ orderId }: { orderId: string }) {
  const { orders, navigate } = useStore();
  const order = orders.find((o) => o.id === orderId) ?? orders[0];

  if (!order) {
    return (
      <div className="pb-12">
        <Header mode="subpage" title="Chi tiết đơn hàng" />
        <main className="max-w-3xl mx-auto px-4 pt-8 text-center text-sm text-slate-600">
          Không tìm thấy đơn hàng.
        </main>
      </div>
    );
  }

  const currentStepIndex = TIMELINE_STEPS.indexOf(order.status);

  return (
    <div className="pb-24">
      <Header mode="subpage" title="Chi tiết đơn hàng" />

      <main className="max-w-3xl mx-auto px-4 pt-4 space-y-4">
        {/* Mã đơn & trạng thái + timeline */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs text-slate-500">Mã đơn hàng</p>
              <p className="text-base font-bold text-slate-900 tabular-nums">#{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Trạng thái đơn hàng</p>
              <p className={`text-sm font-bold ${getOrderStatusStyle(order.status)}`}>
                {order.status}
              </p>
            </div>
          </div>

          {order.status === 'Đã hủy' ? (
            <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium flex items-center gap-2">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>Đơn hàng này đã bị hủy.</span>
            </div>
          ) : (
            <div className="pt-2">
              <div className="grid grid-cols-4 gap-1.5">
                {TIMELINE_STEPS.map((step, idx) => {
                  const completed = currentStepIndex >= idx;
                  return (
                    <div key={step} className="flex flex-col items-center text-center gap-1.5">
                      <div className="w-full flex items-center">
                        <div
                          className={`h-1 flex-1 rounded-full ${
                            idx === 0
                              ? 'bg-transparent'
                              : completed
                              ? 'bg-blue-600'
                              : 'bg-slate-200'
                          }`}
                        />
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            completed
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                        <div
                          className={`h-1 flex-1 rounded-full ${
                            idx === TIMELINE_STEPS.length - 1
                              ? 'bg-transparent'
                              : currentStepIndex > idx
                              ? 'bg-blue-600'
                              : 'bg-slate-200'
                          }`}
                        />
                      </div>
                      <span
                        className={`text-[11px] leading-tight ${
                          completed ? 'font-semibold text-slate-900' : 'text-slate-400'
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <p className="text-xs text-slate-400 tabular-nums">Thời gian đặt: {order.createdAt}</p>
        </section>

        {/* Thông tin nhận hàng */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2">
          <h2 className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>Địa chỉ giao hàng</span>
          </h2>
          <p className="text-sm font-semibold text-slate-900">
            {order.customerName} · {order.phone}
          </p>
          <p className="text-xs text-slate-600">{order.email}</p>
          <p className="text-sm text-slate-700 leading-relaxed">{order.address}</p>
          {order.note && (
            <p className="text-xs text-slate-500 pt-1">Ghi chú: {order.note}</p>
          )}
        </section>

        {/* Danh sách sản phẩm */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
          <h2 className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
            <Package className="w-4 h-4 text-blue-600" />
            <span>Danh sách sản phẩm</span>
          </h2>
          <div className="divide-y divide-slate-100">
            {order.items.map((item, idx) => (
              <button
                key={`${item.productId}-${idx}`}
                type="button"
                onClick={() => navigate({ name: 'product_detail', productId: item.productId })}
                className="w-full py-3 first:pt-1 last:pb-1 flex items-center gap-3 text-left cursor-pointer"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                  <ProductVisual
                    image={item.image}
                    visualKind={item.visualKind}
                    alt={item.name}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.variation} · SL: {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold text-slate-900 tabular-nums shrink-0">
                  {formatVND(item.price * item.quantity)}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Thanh toán & vận chuyển */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2.5 text-sm">
          <div className="flex justify-between text-slate-600">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-slate-400" />
              Vận chuyển
            </span>
            <span className="font-medium text-slate-900">{order.shippingMethod}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Phương thức thanh toán</span>
            <span className="font-medium text-slate-900 text-right">{order.paymentMethod}</span>
          </div>
          <div className="pt-2 border-t border-slate-100 space-y-1.5">
            <div className="flex justify-between text-slate-600">
              <span>Tiền hàng</span>
              <span className="tabular-nums text-slate-900">{formatVND(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Phí vận chuyển</span>
              <span className="tabular-nums text-slate-900">
                {order.shippingFee === 0 ? 'Miễn phí' : formatVND(order.shippingFee)}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Giảm giá</span>
              <span className="tabular-nums text-emerald-700">
                -{formatVND(order.discount)}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
              <span className="font-semibold text-slate-900">Tổng thanh toán</span>
              <span className="text-lg font-bold text-blue-700 tabular-nums">
                {formatVND(order.total)}
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
