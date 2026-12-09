import { BottomNavigation } from './components/common/BottomNavigation';
import { ToastContainer } from './components/common/Toast';
import { StoreProvider, useStore } from './context/StoreContext';
import { AccountScreen } from './screens/AccountScreen';
import {
  AddressesScreen,
  PersonalInfoScreen,
  VouchersScreen,
} from './screens/AccountSubScreens';
import { BlogDetailScreen } from './screens/BlogDetailScreen';
import { BlogListScreen } from './screens/BlogListScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { ContactScreen } from './screens/ContactScreen';
import { FavoritesScreen } from './screens/FavoritesScreen';
import { HomeScreen } from './screens/HomeScreen';
import { OrderDetailScreen } from './screens/OrderDetailScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { OrderSuccessScreen } from './screens/OrderSuccessScreen';
import { PolicyScreen } from './screens/PolicyScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { ProductListScreen } from './screens/ProductListScreen';
import { SearchScreen } from './screens/SearchScreen';

function AppRouter() {
  const { route } = useStore();

  const showBottomNav = [
    'home',
    'products',
    'cart',
    'blog',
    'account',
    'search',
    'orders',
    'favorites',
    'vouchers',
    'addresses',
    'personal_info',
    'policy',
    'contact',
    'blog_detail',
  ].includes(route.name);

  const renderScreen = () => {
    switch (route.name) {
      case 'home':
        return <HomeScreen />;
      case 'products':
        return <ProductListScreen initialCategory={route.category} />;
      case 'product_detail':
        return <ProductDetailScreen productId={route.productId} />;
      case 'search':
        return <SearchScreen />;
      case 'cart':
        return <CartScreen />;
      case 'checkout':
        return <CheckoutScreen />;
      case 'order_success':
        return <OrderSuccessScreen orderId={route.orderId} />;
      case 'blog':
        return <BlogListScreen />;
      case 'blog_detail':
        return <BlogDetailScreen postId={route.postId} />;
      case 'account':
        return <AccountScreen />;
      case 'orders':
        return <OrdersScreen initialStatus={route.initialStatus} />;
      case 'order_detail':
        return <OrderDetailScreen orderId={route.orderId} />;
      case 'favorites':
        return <FavoritesScreen />;
      case 'personal_info':
        return <PersonalInfoScreen />;
      case 'addresses':
        return <AddressesScreen />;
      case 'vouchers':
        return <VouchersScreen />;
      case 'policy':
        return <PolicyScreen policyType={route.policyType} />;
      case 'contact':
        return <ContactScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {renderScreen()}
      {showBottomNav && <BottomNavigation />}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
