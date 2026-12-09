export type CategoryName =
  | 'Ốp lưng'
  | 'Cáp sạc'
  | 'Củ sạc'
  | 'Kính cường lực'
  | 'Tai nghe'
  | 'Pin dự phòng'
  | 'Giá đỡ điện thoại'
  | 'Phụ kiện khác';

export type SortOption =
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'best_selling'
  | 'top_rated';

export type ProductVisualKind =
  | 'photo'
  | 'case_silicone'
  | 'cable_lightning'
  | 'charger_gan65'
  | 'glass_privacy'
  | 'glass_clear'
  | 'earbuds_sport'
  | 'powerbank_magsafe'
  | 'holder_car'
  | 'cleaning_kit'
  | 'wallet_magsafe';

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  variation: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryName;
  image: string;
  gallery?: string[];
  visualKind: ProductVisualKind;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  sold: number;
  stock: number;
  isFeatured?: boolean;
  isNew?: boolean;
  description: string;
  specifications: { label: string; value: string }[];
  variations: string[];
  reviews: ProductReview[];
}

export interface CartItem {
  id: string;
  productId: string;
  variation: string;
  quantity: number;
  selected: boolean;
}

export type OrderStatus =
  | 'Chờ xác nhận'
  | 'Đang chuẩn bị'
  | 'Đang giao'
  | 'Đã giao'
  | 'Đã hủy';

export type ShippingMethodId = 'standard' | 'fast';
export type PaymentMethodId = 'cod' | 'bank' | 'ewallet';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  visualKind: ProductVisualKind;
  variation: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  customerName: string;
  phone: string;
  email: string;
  address: string;
  note?: string;
  shippingMethod: string;
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  reviewedProductIds?: string[];
}

export type BlogCategory =
  | 'Mẹo sử dụng'
  | 'Tin công nghệ'
  | 'Hướng dẫn'
  | 'Review sản phẩm';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  category: BlogCategory;
  image: string;
  visualTone: 'workspace' | 'charging' | 'protection' | 'audio';
  readTime: string;
}

export interface Voucher {
  code: string;
  title: string;
  description: string;
  discountType: 'percent' | 'fixed' | 'freeship';
  value: number;
  maxDiscount?: number;
  minOrder: number;
  expiry: string;
}

export interface AddressInfo {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  avatarInitials: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export type MainTab = 'home' | 'products' | 'cart' | 'blog' | 'account';

export type Route =
  | { name: 'home' }
  | { name: 'products'; category?: CategoryName | 'Tất cả' }
  | { name: 'product_detail'; productId: string }
  | { name: 'search' }
  | { name: 'cart' }
  | { name: 'checkout' }
  | { name: 'order_success'; orderId: string }
  | { name: 'blog' }
  | { name: 'blog_detail'; postId: string }
  | { name: 'account' }
  | { name: 'orders'; initialStatus?: OrderStatus | 'Tất cả' }
  | { name: 'order_detail'; orderId: string }
  | { name: 'favorites' }
  | { name: 'personal_info' }
  | { name: 'addresses' }
  | { name: 'vouchers' }
  | { name: 'policy'; policyType: 'warranty' | 'return' | 'privacy' }
  | { name: 'contact' };
