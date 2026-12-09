import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_USER,
  INITIAL_ADDRESSES,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  PRODUCTS,
  VOUCHERS,
} from '../data/mockData';
import {
  AddressInfo,
  AppNotification,
  CartItem,
  MainTab,
  Order,
  PaymentMethodId,
  Product,
  ProductReview,
  Route,
  ShippingMethodId,
  UserProfile,
} from '../types';

export interface ToastItem {
  id: string;
  message: string;
  tone?: 'default' | 'success' | 'error';
}

interface CheckoutPayload {
  customerName: string;
  phone: string;
  email: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  note: string;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
}

interface StoreContextValue {
  route: Route;
  activeMainTab: MainTab;
  navigate: (nextRoute: Route) => void;
  goBack: () => void;
  products: Product[];
  cart: CartItem[];
  cartCount: number;
  appliedVoucherCode: string | null;
  favorites: string[];
  recentSearches: string[];
  orders: Order[];
  isLoggedIn: boolean;
  user: UserProfile;
  addresses: AddressInfo[];
  notifications: AppNotification[];
  unreadNotificationsCount: number;
  notificationOpen: boolean;
  setNotificationOpen: (open: boolean) => void;
  markAllNotificationsRead: () => void;
  toasts: ToastItem[];
  showToast: (message: string, tone?: 'default' | 'success' | 'error') => void;
  addToCart: (productId: string, variation: string, quantity?: number, openCartToast?: boolean) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  toggleCartItemSelected: (cartItemId: string) => void;
  toggleSelectAllCart: (selected: boolean) => void;
  removeCartItem: (cartItemId: string) => void;
  applyVoucher: (code: string) => { ok: boolean; message: string };
  removeVoucher: () => void;
  cartSummary: {
    selectedItems: (CartItem & { product: Product })[];
    subtotal: number;
    shippingFee: number;
    discount: number;
    total: number;
  };
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  addRecentSearch: (keyword: string) => void;
  clearRecentSearches: () => void;
  placeOrder: (payload: CheckoutPayload) => Order | null;
  submitProductReview: (orderId: string, productId: string, rating: number, comment: string) => void;
  login: (identifier: string, password: string) => boolean;
  quickDemoLogin: () => void;
  register: (payload: { fullName: string; phone: string; email: string; password: string }) => boolean;
  logout: () => void;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  addAddress: (address: Omit<AddressInfo, 'id'>) => void;
  setDefaultAddress: (id: string) => void;
  deleteAddress: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = 'goc_phu_kien_state_v1';

interface PersistedState {
  cart: CartItem[];
  appliedVoucherCode: string | null;
  favorites: string[];
  recentSearches: string[];
  orders: Order[];
  isLoggedIn: boolean;
  user: UserProfile;
  addresses: AddressInfo[];
  customReviews: Record<string, ProductReview[]>;
}

function loadPersistedState(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<PersistedState>;
  } catch {
    return {};
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => loadPersistedState(), []);

  const [history, setHistory] = useState<Route[]>([{ name: 'home' }]);
  const route = history[history.length - 1];

  const [cart, setCart] = useState<CartItem[]>(initial.cart ?? []);
  const [appliedVoucherCode, setAppliedVoucherCode] = useState<string | null>(
    initial.appliedVoucherCode ?? null
  );
  const [favorites, setFavorites] = useState<string[]>(initial.favorites ?? ['sp-01', 'sp-04']);
  const [recentSearches, setRecentSearches] = useState<string[]>(
    initial.recentSearches ?? ['Ốp lưng iPhone', 'Cáp Type-C', 'Sạc nhanh 20W']
  );
  const [orders, setOrders] = useState<Order[]>(initial.orders ?? INITIAL_ORDERS);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(initial.isLoggedIn ?? false);
  const [user, setUser] = useState<UserProfile>(initial.user ?? DEFAULT_USER);
  const [addresses, setAddresses] = useState<AddressInfo[]>(initial.addresses ?? INITIAL_ADDRESSES);
  const [customReviews, setCustomReviews] = useState<Record<string, ProductReview[]>>(
    initial.customReviews ?? {}
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      const stateToSave: PersistedState = {
        cart,
        appliedVoucherCode,
        favorites,
        recentSearches,
        orders,
        isLoggedIn,
        user,
        addresses,
        customReviews,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, appliedVoucherCode, favorites, recentSearches, orders, isLoggedIn, user, addresses, customReviews]);

  const products = useMemo(() => {
    return PRODUCTS.map((p) => ({
      ...p,
      reviews: [...(customReviews[p.id] ?? []), ...p.reviews],
    }));
  }, [customReviews]);

  const showToast = useCallback(
    (message: string, tone: 'default' | 'success' | 'error' = 'default') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2400);
    },
    []
  );

  const navigate = useCallback((nextRoute: Route) => {
    setHistory((prev) => {
      const topLevel: Route['name'][] = ['home', 'products', 'cart', 'blog', 'account'];
      if (topLevel.includes(nextRoute.name) && nextRoute.name !== 'products') {
        return [nextRoute];
      }
      if (nextRoute.name === 'products' && !nextRoute.category) {
        return [nextRoute];
      }
      return [...prev, nextRoute];
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ name: 'home' }]));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const activeMainTab: MainTab = useMemo(() => {
    switch (route.name) {
      case 'home':
        return 'home';
      case 'products':
      case 'product_detail':
      case 'search':
        return 'products';
      case 'cart':
      case 'checkout':
      case 'order_success':
        return 'cart';
      case 'blog':
      case 'blog_detail':
        return 'blog';
      case 'account':
      case 'orders':
      case 'order_detail':
      case 'favorites':
      case 'personal_info':
      case 'addresses':
      case 'vouchers':
      case 'policy':
      case 'contact':
        return 'account';
      default:
        return 'home';
    }
  }, [route.name]);

  const addToCart = useCallback(
    (productId: string, variation: string, quantity = 1, openCartToast = true) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === productId && item.variation === variation
        );
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + quantity, selected: true }
              : item
          );
        }
        return [
          ...prev,
          {
            id: `${productId}__${variation}`,
            productId,
            variation,
            quantity,
            selected: true,
          },
        ];
      });
      if (openCartToast) {
        showToast('Đã thêm sản phẩm vào giỏ hàng', 'success');
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  }, []);

  const toggleCartItemSelected = useCallback((cartItemId: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === cartItemId ? { ...item, selected: !item.selected } : item
      )
    );
  }, []);

  const toggleSelectAllCart = useCallback((selected: boolean) => {
    setCart((prev) => prev.map((item) => ({ ...item, selected })));
  }, []);

  const removeCartItem = useCallback(
    (cartItemId: string) => {
      setCart((prev) => prev.filter((item) => item.id !== cartItemId));
      showToast('Đã xóa sản phẩm');
    },
    [showToast]
  );

  const calculateSummary = useCallback(
    (shippingFeeOverride?: number) => {
      const selectedItems = cart
        .filter((c) => c.selected)
        .map((c) => {
          const product = products.find((p) => p.id === c.productId);
          return product ? { ...c, product } : null;
        })
        .filter((x): x is CartItem & { product: Product } => x !== null);

      const subtotal = selectedItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );

      const baseShipping =
        shippingFeeOverride !== undefined
          ? shippingFeeOverride
          : subtotal === 0 || subtotal >= 300000
          ? 0
          : 20000;

      let discount = 0;
      if (appliedVoucherCode && subtotal > 0) {
        const voucher = VOUCHERS.find(
          (v) => v.code.toUpperCase() === appliedVoucherCode.toUpperCase()
        );
        if (voucher && subtotal >= voucher.minOrder) {
          if (voucher.discountType === 'percent') {
            const raw = Math.round((subtotal * voucher.value) / 100);
            discount = voucher.maxDiscount ? Math.min(raw, voucher.maxDiscount) : raw;
          } else if (voucher.discountType === 'fixed') {
            discount = voucher.value;
          } else if (voucher.discountType === 'freeship') {
            discount = Math.min(baseShipping, voucher.value);
          }
        }
      }

      const total = Math.max(0, subtotal + baseShipping - discount);
      return { selectedItems, subtotal, shippingFee: baseShipping, discount, total };
    },
    [cart, products, appliedVoucherCode]
  );

  const cartSummary = useMemo(() => calculateSummary(), [calculateSummary]);

  const applyVoucher = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        return { ok: false, message: 'Vui lòng nhập mã giảm giá' };
      }
      const voucher = VOUCHERS.find((v) => v.code === code);
      if (!voucher) {
        return { ok: false, message: 'Mã giảm giá không hợp lệ hoặc đã hết hạn' };
      }
      if (cartSummary.subtotal < voucher.minOrder) {
        return {
          ok: false,
          message: `Đơn hàng cần tối thiểu ${voucher.minOrder.toLocaleString('vi-VN')}₫ để áp dụng mã này`,
        };
      }
      setAppliedVoucherCode(voucher.code);
      showToast(`Đã áp dụng mã ${voucher.code}`, 'success');
      return { ok: true, message: `Đã áp dụng mã ${voucher.code}` };
    },
    [cartSummary.subtotal, showToast]
  );

  const removeVoucher = useCallback(() => {
    setAppliedVoucherCode(null);
    showToast('Đã bỏ mã giảm giá');
  }, [showToast]);

  const toggleFavorite = useCallback(
    (productId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Đã xóa khỏi yêu thích');
          return prev.filter((id) => id !== productId);
        }
        showToast('Đã thêm vào yêu thích', 'success');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isFavorite = useCallback(
    (productId: string) => favorites.includes(productId),
    [favorites]
  );

  const addRecentSearch = useCallback((keyword: string) => {
    const trimmed = keyword.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => [trimmed, ...prev.filter((k) => k !== trimmed)].slice(0, 6));
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const placeOrder = useCallback(
    (payload: CheckoutPayload): Order | null => {
      const shippingFee =
        payload.shippingMethod === 'fast'
          ? 35000
          : cartSummary.subtotal >= 300000
          ? 0
          : 20000;
      const summary = calculateSummary(shippingFee);
      if (summary.selectedItems.length === 0) return null;

      const shippingLabel =
        payload.shippingMethod === 'fast' ? 'Giao hàng nhanh' : 'Giao hàng tiêu chuẩn';
      const paymentLabel =
        payload.paymentMethod === 'cod'
          ? 'Thanh toán khi nhận hàng (COD)'
          : payload.paymentMethod === 'bank'
          ? 'Chuyển khoản ngân hàng'
          : 'Ví điện tử';

      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, '0');
      const id = `GPK${now.getFullYear().toString().slice(-2)}${pad(now.getMonth() + 1)}${pad(
        now.getDate()
      )}${Math.floor(10 + Math.random() * 89)}`;
      const createdAt = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} · ${pad(
        now.getHours()
      )}:${pad(now.getMinutes())}`;

      const newOrder: Order = {
        id,
        createdAt,
        status: 'Chờ xác nhận',
        items: summary.selectedItems.map((item) => ({
          productId: item.productId,
          name: item.product.name,
          image: item.product.image,
          visualKind: item.product.visualKind,
          variation: item.variation,
          price: item.product.price,
          quantity: item.quantity,
        })),
        customerName: payload.customerName,
        phone: payload.phone,
        email: payload.email,
        address: `${payload.street}, ${payload.ward}, ${payload.district}, ${payload.province}`,
        note: payload.note.trim() || undefined,
        shippingMethod: shippingLabel,
        paymentMethod: paymentLabel,
        subtotal: summary.subtotal,
        shippingFee: summary.shippingFee,
        discount: summary.discount,
        total: summary.total,
        reviewedProductIds: [],
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart((prev) => prev.filter((item) => !item.selected));
      setAppliedVoucherCode(null);
      setNotifications((prev) => [
        {
          id: `tb-${Date.now()}`,
          title: `Đặt hàng thành công #${id}`,
          message: 'Góc Phụ Kiện đã tiếp nhận đơn hàng của bạn và đang xác nhận.',
          time: 'Vừa xong',
          read: false,
        },
        ...prev,
      ]);
      showToast('Đặt hàng thành công', 'success');
      return newOrder;
    },
    [calculateSummary, cartSummary.subtotal, showToast]
  );

  const submitProductReview = useCallback(
    (orderId: string, productId: string, rating: number, comment: string) => {
      const targetOrder = orders.find((o) => o.id === orderId);
      const orderItem = targetOrder?.items.find((i) => i.productId === productId);
      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, '0');
      const newReview: ProductReview = {
        id: `dg-${Date.now()}`,
        author: isLoggedIn ? user.fullName : targetOrder?.customerName || 'Khách hàng',
        rating,
        date: `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`,
        variation: orderItem?.variation || 'Mặc định',
        comment: comment.trim(),
      };
      setCustomReviews((prev) => ({
        ...prev,
        [productId]: [newReview, ...(prev[productId] ?? [])],
      }));
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                reviewedProductIds: [...(o.reviewedProductIds ?? []), productId],
              }
            : o
        )
      );
      showToast('Cảm ơn bạn đã gửi đánh giá', 'success');
    },
    [isLoggedIn, orders, showToast, user.fullName]
  );

  const login = useCallback(
    (identifier: string, password: string): boolean => {
      if (!identifier.trim() || !password.trim()) {
        showToast('Vui lòng nhập đầy đủ thông tin', 'error');
        return false;
      }
      setIsLoggedIn(true);
      if (identifier.includes('@')) {
        setUser((prev) => ({ ...prev, email: identifier.trim() }));
      } else {
        setUser((prev) => ({ ...prev, phone: identifier.trim() }));
      }
      showToast('Đăng nhập thành công', 'success');
      return true;
    },
    [showToast]
  );

  const quickDemoLogin = useCallback(() => {
    setUser(DEFAULT_USER);
    setIsLoggedIn(true);
    showToast('Đăng nhập thành công', 'success');
  }, [showToast]);

  const register = useCallback(
    (payload: { fullName: string; phone: string; email: string; password: string }): boolean => {
      const parts = payload.fullName.trim().split(/\s+/);
      const initials =
        parts.length >= 2
          ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
          : payload.fullName.trim().slice(0, 2).toUpperCase();
      setUser({
        id: `kh-${Date.now()}`,
        fullName: payload.fullName.trim(),
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        avatarInitials: initials || 'KH',
      });
      setIsLoggedIn(true);
      showToast('Đăng ký tài khoản thành công', 'success');
      return true;
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    showToast('Đã đăng xuất tài khoản');
  }, [showToast]);

  const updateUserProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setUser((prev) => {
        const next = { ...prev, ...patch };
        if (patch.fullName) {
          const parts = patch.fullName.trim().split(/\s+/);
          next.avatarInitials =
            parts.length >= 2
              ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
              : patch.fullName.trim().slice(0, 2).toUpperCase();
        }
        return next;
      });
      showToast('Đã cập nhật thông tin cá nhân', 'success');
    },
    [showToast]
  );

  const addAddress = useCallback(
    (address: Omit<AddressInfo, 'id'>) => {
      const id = `dc-${Date.now()}`;
      setAddresses((prev) => {
        const normalized = address.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
        return [{ ...address, id }, ...normalized];
      });
      showToast('Đã thêm địa chỉ giao hàng', 'success');
    },
    [showToast]
  );

  const setDefaultAddress = useCallback(
    (id: string) => {
      setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
      showToast('Đã đặt làm địa chỉ mặc định', 'success');
    },
    [showToast]
  );

  const deleteAddress = useCallback(
    (id: string) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast('Đã xóa địa chỉ');
    },
    [showToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const value: StoreContextValue = {
    route,
    activeMainTab,
    navigate,
    goBack,
    products,
    cart,
    cartCount,
    appliedVoucherCode,
    favorites,
    recentSearches,
    orders,
    isLoggedIn,
    user,
    addresses,
    notifications,
    unreadNotificationsCount,
    notificationOpen,
    setNotificationOpen,
    markAllNotificationsRead,
    toasts,
    showToast,
    addToCart,
    updateCartQuantity,
    toggleCartItemSelected,
    toggleSelectAllCart,
    removeCartItem,
    applyVoucher,
    removeVoucher,
    cartSummary,
    toggleFavorite,
    isFavorite,
    addRecentSearch,
    clearRecentSearches,
    placeOrder,
    submitProductReview,
    login,
    quickDemoLogin,
    register,
    logout,
    updateUserProfile,
    addAddress,
    setDefaultAddress,
    deleteAddress,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
