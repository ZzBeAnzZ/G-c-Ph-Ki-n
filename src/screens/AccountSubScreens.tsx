import React, { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { Header } from '../components/common/Header';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { useStore } from '../context/StoreContext';
import { VOUCHERS } from '../data/mockData';

export function PersonalInfoScreen() {
  const { user, updateUserProfile, showToast } = useStore();
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      showToast('Vui lòng nhập đầy đủ thông tin', 'error');
      return;
    }
    updateUserProfile({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });
  };

  return (
    <div className="pb-24">
      <Header mode="subpage" title="Thông tin cá nhân" />
      <main className="max-w-xl mx-auto px-4 pt-4">
        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Họ và tên
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Số điện thoại
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>
          <PrimaryButton type="submit" fullWidth>
            Lưu thay đổi
          </PrimaryButton>
        </form>
      </main>
    </div>
  );
}

export function AddressesScreen() {
  const { addresses, addAddress, setDefaultAddress, deleteAddress, showToast } = useStore();
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState('Nhà riêng');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [province, setProvince] = useState('');
  const [district, setDistrict] = useState('');
  const [ward, setWard] = useState('');
  const [street, setStreet] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !province.trim() || !street.trim()) {
      showToast('Vui lòng nhập đầy đủ thông tin', 'error');
      return;
    }
    addAddress({
      label: label.trim() || 'Địa chỉ',
      fullName: fullName.trim(),
      phone: phone.trim(),
      province: province.trim(),
      district: district.trim(),
      ward: ward.trim(),
      street: street.trim(),
      isDefault: addresses.length === 0,
    });
    setAdding(false);
    setFullName('');
    setPhone('');
    setProvince('');
    setDistrict('');
    setWard('');
    setStreet('');
  };

  return (
    <div className="pb-24">
      <Header
        mode="subpage"
        title="Địa chỉ giao hàng"
        rightAction={
          <button
            type="button"
            onClick={() => setAdding(!adding)}
            className="min-h-[36px] px-3 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm mới
          </button>
        }
      />

      <main className="max-w-xl mx-auto px-4 pt-4 space-y-4">
        {adding && (
          <form
            onSubmit={handleAdd}
            className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3"
          >
            <h2 className="font-display text-sm font-bold text-slate-900">
              Thêm địa chỉ mới
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder="Nhãn (Nhà riêng / Văn phòng)"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
              <input
                type="text"
                placeholder="Họ và tên *"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
              <input
                type="tel"
                placeholder="Số điện thoại *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
              <input
                type="text"
                placeholder="Tỉnh/Thành phố *"
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
              <input
                type="text"
                placeholder="Quận/Huyện"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
              <input
                type="text"
                placeholder="Phường/Xã"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
            </div>
            <input
              type="text"
              placeholder="Địa chỉ cụ thể (số nhà, tên đường) *"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-xs"
            />
            <div className="flex gap-2">
              <PrimaryButton type="submit" fullWidth>
                Lưu địa chỉ
              </PrimaryButton>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-slate-900">{addr.label}</span>
                  {addr.isDefault && (
                    <span className="text-blue-700 font-semibold">· Mặc định</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Đặt mặc định
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteAddress(addr.id)}
                    aria-label="Xóa địa chỉ"
                    className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm font-semibold text-slate-900">
                {addr.fullName} · {addr.phone}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {[addr.street, addr.ward, addr.district, addr.province]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export function VouchersScreen() {
  const { applyVoucher, appliedVoucherCode, navigate } = useStore();

  return (
    <div className="pb-24">
      <Header mode="subpage" title="Mã giảm giá" />
      <main className="max-w-xl mx-auto px-4 pt-4 space-y-3">
        {VOUCHERS.map((voucher) => {
          const isApplied = appliedVoucherCode === voucher.code;
          return (
            <div
              key={voucher.code}
              className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-sm text-blue-700">
                    {voucher.code}
                  </span>
                  <span className="text-xs text-slate-400">· HSD: {voucher.expiry}</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">{voucher.title}</p>
                <p className="text-xs text-slate-600">{voucher.description}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const res = applyVoucher(voucher.code);
                  if (res.ok) navigate({ name: 'cart' });
                }}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer ${
                  isApplied
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {isApplied ? 'Đang dùng' : 'Áp dụng'}
              </button>
            </div>
          );
        })}
      </main>
    </div>
  );
}
