import { BookOpen, Grid2X2, Home, ShoppingBag, User } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { MainTab } from '../../types';

export function BottomNavigation() {
  const { activeMainTab, navigate, cartCount } = useStore();

  const items: {
    id: MainTab;
    label: string;
    icon: typeof Home;
    onClick: () => void;
    badge?: number;
  }[] = [
    {
      id: 'home',
      label: 'Trang chủ',
      icon: Home,
      onClick: () => navigate({ name: 'home' }),
    },
    {
      id: 'products',
      label: 'Sản phẩm',
      icon: Grid2X2,
      onClick: () => navigate({ name: 'products', category: 'Tất cả' }),
    },
    {
      id: 'cart',
      label: 'Giỏ hàng',
      icon: ShoppingBag,
      onClick: () => navigate({ name: 'cart' }),
      badge: cartCount,
    },
    {
      id: 'blog',
      label: 'Blog',
      icon: BookOpen,
      onClick: () => navigate({ name: 'blog' }),
    },
    {
      id: 'account',
      label: 'Tài khoản',
      icon: User,
      onClick: () => navigate({ name: 'account' }),
    },
  ];

  return (
    <nav
      aria-label="Điều hướng chính"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-5 h-[58px]">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeMainTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors cursor-pointer ${
                isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="relative">
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.8} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </span>
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
