import React, { useState } from 'react';
import {
  ChevronRight,
  FileText,
  Heart,
  Lock,
  LogOut,
  MapPin,
  Package,
  Phone,
  RotateCcw,
  ShieldCheck,
  Tag,
  User,
} from 'lucide-react';
import { Header } from '../components/common/Header';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { useStore } from '../context/StoreContext';

export function AccountScreen() {
  const {
    isLoggedIn,
    user,
    login,
    quickDemoLogin,
    register,
    logout,
    navigate,
    showToast,
    orders,
    favorites,
  } = useStore();

  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(identifier, password);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regPhone.trim() || !regEmail.trim() || !regPass.trim()) {
      showToast('Vui lòng nhập đầy đủ thông tin', 'error');
      return;
    }
    if (regPass !== regConfirm) {
      showToast('Mật khẩu xác nhận chưa khớp', 'error');
      return;
    }
    register({
      fullName: regName,
      phone: regPhone,
      email: regEmail,
      password: regPass,
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="pb-24">
        <Header mode="subpage" title="Tài khoản" />

        <main className="max-w-md mx-auto px-4 pt-6 space-y-5">
          {/* Chuyển đổi Đăng nhập / Đăng ký */}
          <div className="grid grid-cols-2 p-1 bg-slate-200/70 rounded-xl">
            <button
              type="button"
              onClick={() => setAuthTab('login')}
              className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                authTab === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('register')}
              className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                authTab === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Đăng ký
            </button>
          </div>

          {authTab === 'login' ? (
            <form
              onSubmit={handleLoginSubmit}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
            >
              <div className="space-y-1">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Chào mừng trở lại
                </h2>
                <p className="text-xs text-slate-500">
                  Đăng nhập để theo dõi đơn hàng và lưu sản phẩm yêu thích.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Email hoặc số điện thoại
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Nhập email hoặc số điện thoại"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setForgotOpen(!forgotOpen)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  Quên mật khẩu?
                </button>
              </div>

              {forgotOpen && (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <p className="text-xs text-slate-600">
                    Nhập email để nhận liên kết đặt lại mật khẩu:
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="flex-1 h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!forgotEmail.trim()) {
                          showToast('Vui lòng nhập đầy đủ thông tin', 'error');
                          return;
                        }
                        showToast('Đã gửi hướng dẫn khôi phục mật khẩu qua email', 'success');
                        setForgotOpen(false);
                      }}
                      className="px-3 h-9 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                    >
                      Gửi
                    </button>
                  </div>
                </div>
              )}

              <PrimaryButton type="submit" fullWidth>
                Đăng nhập
              </PrimaryButton>

              <button
                type="button"
                onClick={quickDemoLogin}
                className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                Đăng nhập nhanh bằng tài khoản mẫu
              </button>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => setAuthTab('register')}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  Đăng ký tài khoản
                </button>
              </div>
            </form>
          ) : (
            <form
              onSubmit={handleRegisterSubmit}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3.5"
            >
              <h2 className="font-display text-lg font-bold text-slate-900">
                Tạo tài khoản mới
              </h2>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Họ và tên
                </label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Nguyễn Minh Quân"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Số điện thoại
                </label>
                <input
                  type="tel"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="0912 345 678"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  placeholder="Tối thiểu 6 ký tự"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Xác nhận mật khẩu
                </label>
                <input
                  type="password"
                  value={regConfirm}
                  onChange={(e) => setRegConfirm(e.target.value)}
                  placeholder="Nhập lại mật khẩu"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="pt-1">
                <PrimaryButton type="submit" fullWidth>
                  Đăng ký
                </PrimaryButton>
              </div>
            </form>
          )}

          {/* Truy cập nhanh chính sách & liên hệ ngay cả khi chưa đăng nhập */}
          <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
            {[
              {
                label: 'Chính sách bảo hành',
                icon: ShieldCheck,
                action: () => navigate({ name: 'policy', policyType: 'warranty' }),
              },
              {
                label: 'Chính sách đổi trả',
                icon: RotateCcw,
                action: () => navigate({ name: 'policy', policyType: 'return' }),
              },
              {
                label: 'Liên hệ hỗ trợ',
                icon: Phone,
                action: () => navigate({ name: 'contact' }),
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="w-full min-h-[52px] px-4 flex items-center justify-between text-sm font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-slate-500" />
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              );
            })}
          </div>
        </main>
      </div>
    );
  }

  const menuItems = [
    {
      label: 'Thông tin cá nhân',
      icon: User,
      onClick: () => navigate({ name: 'personal_info' }),
    },
    {
      label: 'Đơn hàng của tôi',
      icon: Package,
      meta: `${orders.length}`,
      onClick: () => navigate({ name: 'orders', initialStatus: 'Tất cả' }),
    },
    {
      label: 'Địa chỉ giao hàng',
      icon: MapPin,
      onClick: () => navigate({ name: 'addresses' }),
    },
    {
      label: 'Sản phẩm yêu thích',
      icon: Heart,
      meta: `${favorites.length}`,
      onClick: () => navigate({ name: 'favorites' }),
    },
    {
      label: 'Mã giảm giá',
      icon: Tag,
      onClick: () => navigate({ name: 'vouchers' }),
    },
    {
      label: 'Chính sách bảo hành',
      icon: ShieldCheck,
      onClick: () => navigate({ name: 'policy', policyType: 'warranty' }),
    },
    {
      label: 'Chính sách đổi trả',
      icon: RotateCcw,
      onClick: () => navigate({ name: 'policy', policyType: 'return' }),
    },
    {
      label: 'Chính sách bảo mật',
      icon: Lock,
      onClick: () => navigate({ name: 'policy', policyType: 'privacy' }),
    },
    {
      label: 'Liên hệ',
      icon: FileText,
      onClick: () => navigate({ name: 'contact' }),
    },
  ];

  return (
    <div className="pb-24">
      <Header mode="subpage" title="Tài khoản" />

      <main className="max-w-2xl mx-auto px-4 pt-4 space-y-4">
        {/* Thông tin khách hàng */}
        <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-600 text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
            {user.avatarInitials}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 truncate">
              {user.fullName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 tabular-nums mt-0.5">
              {user.phone}
            </p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
        </section>

        {/* Menu tài khoản */}
        <section className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="w-full min-h-[54px] px-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors cursor-pointer text-left"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-slate-800">
                  <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  {item.label}
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  {item.meta && (
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {item.meta}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={logout}
            className="w-full min-h-[54px] px-4 flex items-center justify-between gap-3 hover:bg-red-50/60 transition-colors cursor-pointer text-left"
          >
            <span className="flex items-center gap-3 text-sm font-semibold text-red-600">
              <span className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <LogOut className="w-4 h-4" />
              </span>
              Đăng xuất
            </span>
          </button>
        </section>
      </main>
    </div>
  );
}
