import React, { useState } from 'react';
import { Banknote, Building2, CheckCircle2, MapPin, Truck, Wallet } from 'lucide-react';
import { Header } from '../components/common/Header';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { ProductVisual } from '../components/common/ProductVisual';
import { useStore } from '../context/StoreContext';
import { formatVND } from '../data/mockData';
import { PaymentMethodId, ShippingMethodId } from '../types';

export function CheckoutScreen() {
  const {
    user,
    isLoggedIn,
    addresses,
    cartSummary,
    placeOrder,
    navigate,
    showToast,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];

  const [customerName, setCustomerName] = useState(
    isLoggedIn ? user.fullName : defaultAddr?.fullName ?? ''
  );
  const [phone, setPhone] = useState(isLoggedIn ? user.phone : defaultAddr?.phone ?? '');
  const [email, setEmail] = useState(isLoggedIn ? user.email : '');
  const [province, setProvince] = useState(defaultAddr?.province ?? 'TP. Hồ Chí Minh');
  const [district, setDistrict] = useState(defaultAddr?.district ?? '');
  const [ward, setWard] = useState(defaultAddr?.ward ?? '');
  const [street, setStreet] = useState(defaultAddr?.street ?? '');
  const [note, setNote] = useState('');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethodId>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('cod');
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const shippingFee =
    shippingMethod === 'fast'
      ? 35000
      : cartSummary.subtotal >= 300000
      ? 0
      : 20000;

  const finalTotal = Math.max(0, cartSummary.subtotal + shippingFee - cartSummary.discount);

  const handleUseSavedAddress = () => {
    if (!defaultAddr) return;
    setCustomerName(defaultAddr.fullName);
    setPhone(defaultAddr.phone);
    setEmail(user.email);
    setProvince(defaultAddr.province);
    setDistrict(defaultAddr.district);
    setWard(defaultAddr.ward);
    setStreet(defaultAddr.street);
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const required: Record<string, string> = {
      customerName,
      phone,
      email,
      province,
      district,
      ward,
      street,
    };

    const nextErrors: Record<string, boolean> = {};
    let hasError = false;
    Object.entries(required).forEach(([k, v]) => {
      if (!v.trim()) {
        nextErrors[k] = true;
        hasError = true;
      }
    });

    if (hasError) {
      setErrors(nextErrors);
      showToast('Vui lòng nhập đầy đủ thông tin', 'error');
      return;
    }

    const order = placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      province: province.trim(),
      district: district.trim(),
      ward: ward.trim(),
      street: street.trim(),
      note,
      shippingMethod,
      paymentMethod,
    });

    if (order) {
      navigate({ name: 'order_success', orderId: order.id });
    }
  };

  const inputClass = (field: string) =>
    `w-full h-11 px-3.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white transition-colors ${
      errors[field]
        ? 'border-red-500 bg-red-50/40 focus:border-red-600'
        : 'border-slate-200 bg-slate-50 focus:border-blue-600'
    }`;

  return (
    <div className="pb-28">
      <Header mode="subpage" title="Thanh toán" />

      <main className="max-w-5xl mx-auto px-4 pt-4">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-5">
            {/* Thông tin giao hàng */}
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>Thông tin giao hàng</span>
                </h2>
                {defaultAddr && (
                  <button
                    type="button"
                    onClick={handleUseSavedAddress}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    Điền nhanh địa chỉ mẫu
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setErrors((prev) => ({ ...prev, customerName: false }));
                    }}
                    placeholder="Nguyễn Văn A"
                    className={inputClass('customerName')}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: false }));
                    }}
                    placeholder="0912 345 678"
                    className={inputClass('phone')}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Email *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({ ...prev, email: false }));
                  }}
                  placeholder="email@example.com"
                  className={inputClass('email')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Tỉnh/Thành phố *
                  </label>
                  <input
                    type="text"
                    value={province}
                    onChange={(e) => {
                      setProvince(e.target.value);
                      setErrors((prev) => ({ ...prev, province: false }));
                    }}
                    placeholder="TP. Hồ Chí Minh"
                    className={inputClass('province')}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Quận/Huyện *
                  </label>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => {
                      setDistrict(e.target.value);
                      setErrors((prev) => ({ ...prev, district: false }));
                    }}
                    placeholder="Quận 3"
                    className={inputClass('district')}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Phường/Xã *
                  </label>
                  <input
                    type="text"
                    value={ward}
                    onChange={(e) => {
                      setWard(e.target.value);
                      setErrors((prev) => ({ ...prev, ward: false }));
                    }}
                    placeholder="Phường Võ Thị Sáu"
                    className={inputClass('ward')}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Địa chỉ cụ thể *
                </label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => {
                    setStreet(e.target.value);
                    setErrors((prev) => ({ ...prev, street: false }));
                  }}
                  placeholder="Số nhà, tên đường..."
                  className={inputClass('street')}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Ghi chú đơn hàng
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ví dụ: Giao giờ hành chính, gọi trước khi đến..."
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>
            </section>

            {/* Phương thức vận chuyển */}
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-600" />
                <span>Phương thức vận chuyển</span>
              </h2>
              <div className="space-y-2.5">
                {[
                  {
                    id: 'standard' as ShippingMethodId,
                    title: 'Giao hàng tiêu chuẩn',
                    desc: 'Nhận hàng sau 2–3 ngày (Miễn phí đơn từ 300.000₫)',
                    fee: cartSummary.subtotal >= 300000 ? 'Miễn phí' : '20.000₫',
                  },
                  {
                    id: 'fast' as ShippingMethodId,
                    title: 'Giao hàng nhanh',
                    desc: 'Nhận hàng trong 24 giờ tại nội thành',
                    fee: '35.000₫',
                  },
                ].map((opt) => {
                  const active = shippingMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setShippingMethod(opt.id)}
                      className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-50/50'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            active ? 'text-blue-600' : 'text-slate-300'
                          }`}
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{opt.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-slate-900 tabular-nums shrink-0">
                        {opt.fee}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Phương thức thanh toán */}
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-slate-900">
                Phương thức thanh toán
              </h2>
              <div className="space-y-2.5">
                {[
                  {
                    id: 'cod' as PaymentMethodId,
                    label: 'Thanh toán khi nhận hàng (COD)',
                    icon: Banknote,
                  },
                  {
                    id: 'bank' as PaymentMethodId,
                    label: 'Chuyển khoản ngân hàng',
                    icon: Building2,
                  },
                  {
                    id: 'ewallet' as PaymentMethodId,
                    label: 'Ví điện tử',
                    icon: Wallet,
                  },
                ].map((pm) => {
                  const Icon = pm.icon;
                  const active = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-50/50'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium text-slate-900">
                        <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-500'}`} />
                        {pm.label}
                      </span>
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-blue-600' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Tóm tắt đơn hàng */}
          <div className="lg:col-span-5">
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
              <h2 className="font-display text-base font-bold text-slate-900">
                Tóm tắt đơn hàng ({cartSummary.selectedItems.length} sản phẩm)
              </h2>

              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {cartSummary.selectedItems.map((item) => (
                  <div key={item.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <ProductVisual
                        image={item.product.image}
                        visualKind={item.product.visualKind}
                        alt={item.product.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-900 line-clamp-1">
                        {item.product.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {item.variation} · SL: {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-900 tabular-nums shrink-0">
                      {formatVND(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Tiền hàng</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {formatVND(cartSummary.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Phí vận chuyển</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Giảm giá</span>
                  <span className="font-medium text-emerald-700 tabular-nums">
                    -{formatVND(cartSummary.discount)}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="font-semibold text-slate-900">Tổng thanh toán</span>
                  <span className="text-lg font-bold text-blue-700 tabular-nums">
                    {formatVND(finalTotal)}
                  </span>
                </div>
              </div>

              <div className="hidden lg:block">
                <PrimaryButton type="submit" fullWidth>
                  Đặt hàng
                </PrimaryButton>
              </div>
            </section>
          </div>

          {/* Sticky button trên mobile */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-4 py-3 pb-safe">
            <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] text-slate-500">Tổng thanh toán</p>
                <p className="text-base font-bold text-blue-700 tabular-nums">
                  {formatVND(finalTotal)}
                </p>
              </div>
              <PrimaryButton type="submit" className="min-w-[160px]">
                Đặt hàng
              </PrimaryButton>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
