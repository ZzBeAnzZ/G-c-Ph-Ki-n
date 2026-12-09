import { CheckCircle2 } from 'lucide-react';
import { Header } from '../components/common/Header';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../data/mockData';

interface OrderSuccessScreenProps {
  orderId: string;
}

export function OrderSuccessScreen({ orderId }: OrderSuccessScreenProps) {
  const { orders, navigate } = useStore();
  const order = orders.find((o) => o.id === orderId) ?? orders[0];

  return (
    <div className="pb-16">
      <Header mode="subpage" title="Xác nhận đơn hàng" />

      <main className="max-w-xl mx-auto px-4 pt-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Đặt hàng thành công!
            </h2>
            <p className="text-sm text-slate-600">
              Cảm ơn bạn đã mua hàng tại Góc Phụ Kiện.
            </p>
          </div>

          {order && (
            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-left space-y-2.5 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Mã đơn hàng</span>
                <span className="font-bold text-slate-900 tabular-nums">#{order.id}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Tổng tiền</span>
                <span className="font-bold text-blue-700 tabular-nums">
                  {formatVND(order.total)}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 shrink-0">Phương thức thanh toán</span>
                <span className="font-medium text-slate-900 text-right">
                  {order.paymentMethod}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <span className="text-slate-500 block text-xs mb-0.5">Địa chỉ giao hàng</span>
                <span className="text-slate-900 font-medium leading-snug block">
                  {order.customerName} · {order.phone}
                </span>
                <span className="text-slate-600 text-xs leading-relaxed block mt-0.5">
                  {order.address}
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <PrimaryButton
              variant="outline"
              fullWidth
              onClick={() =>
                order
                  ? navigate({ name: 'order_detail', orderId: order.id })
                  : navigate({ name: 'orders', initialStatus: 'Tất cả' })
              }
            >
              Xem đơn hàng
            </PrimaryButton>
            <PrimaryButton fullWidth onClick={() => navigate({ name: 'home' })}>
              Tiếp tục mua sắm
            </PrimaryButton>
          </div>
        </div>
      </main>
    </div>
  );
}
