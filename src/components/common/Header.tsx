import React from 'react';
import { ArrowLeft, Bell, CheckCheck, Smartphone, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  mode?: 'home' | 'subpage';
  title?: string;
  rightAction?: React.ReactNode;
}

export function Header({ mode = 'home', title, rightAction }: HeaderProps) {
  const {
    navigate,
    goBack,
    unreadNotificationsCount,
    notifications,
    notificationOpen,
    setNotificationOpen,
    markAllNotificationsRead,
  } = useStore();

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 h-[54px] flex items-center gap-3">
          {mode === 'home' ? (
            <>
              <button
                type="button"
                onClick={() => navigate({ name: 'home' })}
                className="flex items-center gap-2 shrink-0 cursor-pointer"
              >
                <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                  <Smartphone className="w-4 h-4" />
                </span>
                <span className="font-display font-bold text-[15px] sm:text-base tracking-tight text-slate-900 whitespace-nowrap">
                  Góc Phụ Kiện
                </span>
              </button>

              <div className="flex-1 min-w-0">
                <SearchBar
                  value=""
                  onChange={() => {}}
                  readOnlyTrigger
                  onTriggerClick={() => navigate({ name: 'search' })}
                  placeholder="Tìm kiếm sản phẩm..."
                />
              </div>

              <button
                type="button"
                onClick={() => setNotificationOpen(!notificationOpen)}
                aria-label="Thông báo"
                className="relative min-w-[42px] min-h-[42px] rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>
            </>
          ) : (
            <div className="w-full flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={goBack}
                  aria-label="Quay lại"
                  className="min-w-[42px] min-h-[42px] -ml-2 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="font-display font-semibold text-base text-slate-900 truncate">
                  {title}
                </h1>
              </div>
              {rightAction && <div className="shrink-0">{rightAction}</div>}
            </div>
          )}
        </div>
      </header>

      {notificationOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center sm:justify-end sm:p-4"
          onClick={() => setNotificationOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white sm:rounded-2xl rounded-b-2xl border border-slate-200 shadow-xl overflow-hidden mt-0 sm:mt-14"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-display font-semibold text-base text-slate-900">
                Thông báo
              </h2>
              <div className="flex items-center gap-2">
                {unreadNotificationsCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-blue-50 cursor-pointer"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Đã đọc tất cả
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setNotificationOpen(false)}
                  aria-label="Đóng thông báo"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="divide-y divide-slate-100 max-h-[65vh] overflow-y-auto">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`px-4 py-3.5 ${item.read ? 'bg-white' : 'bg-blue-50/50'}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {item.title}
                    </p>
                    <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {item.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
