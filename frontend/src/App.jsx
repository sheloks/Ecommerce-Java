import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import './i18n';
import LoadingSpinner from './components/ui/LoadingSpinner';
import LanguageSwitcher from './components/ui/LanguageSwitcher'; // Asumiendo que está aquí

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Cart = lazy(() => import('./pages/Cart'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Profile = lazy(() => import('./pages/Profile'));
const Orders = lazy(() => import('./pages/Orders'));
const OrderDetails = lazy(() => import('./pages/OrderDetails'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('./pages/admin/Products'));
const AdminProductForm = lazy(() => import('./pages/admin/ProductForm'));
const AdminCategories = lazy(() => import('./pages/admin/Categories'));
const AdminOrders = lazy(() => import('./pages/admin/Orders'));
const AdminOrderDetails = lazy(() => import('./pages/admin/OrderDetails'));
const AdminUsers = lazy(() => import('./pages/admin/Users'));

// Auth guards
const ProtectedRoute = lazy(() => import('./components/auth/ProtectedRoute'));
const AdminRoute = lazy(() => import('./components/auth/AdminRoute'));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <LoadingSpinner size="lg" />
  </div>
);

// Navbar con traducciones (opcional - si quieres reemplazar el Navbar original)
const TranslatedNavbar = () => {
  const { t } = useTranslation();
  
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <a href="/" className="text-xl font-bold text-gray-800">
                {t('app_name') || t('welcome')}
              </a>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <a href="/" className="text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
                {t('home')}
              </a>
              <a href="/products" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
                {t('products')}
              </a>
              <a href="/cart" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium">
                {t('cart')}
              </a>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <a href="/login" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md text-sm">
              {t('login')}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Usa TranslatedNavbar o el original según prefieras */}
        <TranslatedNavbar />
        {/* O <Navbar /> si prefieres mantener el original pero modificarlo después */}
        
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected Routes */}
              <Route path="/cart" element={
                <Suspense fallback={<PageLoader />}>
                  <ProtectedRoute>
                    <Cart />
                  </ProtectedRoute>
                </Suspense>
              } />
              <Route path="/checkout" element={
                <Suspense fallback={<PageLoader />}>
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                </Suspense>
              } />
              <Route path="/profile" element={
                <Suspense fallback={<PageLoader />}>
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                </Suspense>
              } />
              <Route path="/orders" element={
                <Suspense fallback={<PageLoader />}>
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                </Suspense>
              } />
              <Route path="/orders/:id" element={
                <Suspense fallback={<PageLoader />}>
                  <ProtectedRoute>
                    <OrderDetails />
                  </ProtectedRoute>
                </Suspense>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                </Suspense>
              } />
              <Route path="/admin/products" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminRoute>
                    <AdminProducts />
                  </AdminRoute>
                </Suspense>
              } />
              <Route path="/admin/products/new" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminRoute>
                    <AdminProductForm />
                  </AdminRoute>
                </Suspense>
              } />
              <Route path="/admin/products/:id/edit" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminRoute>
                    <AdminProductForm />
                  </AdminRoute>
                </Suspense>
              } />
              <Route path="/admin/categories" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminRoute>
                    <AdminCategories />
                  </AdminRoute>
                </Suspense>
              } />
              <Route path="/admin/orders" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminRoute>
                    <AdminOrders />
                  </AdminRoute>
                </Suspense>
              } />
              <Route path="/admin/orders/:id" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminRoute>
                    <AdminOrderDetails />
                  </AdminRoute>
                </Suspense>
              } />
              <Route path="/admin/users" element={
                <Suspense fallback={<PageLoader />}>
                  <AdminRoute>
                    <AdminUsers />
                  </AdminRoute>
                </Suspense>
              } />
            </Routes>
          </Suspense>
        </main>
        
        <Footer />
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;