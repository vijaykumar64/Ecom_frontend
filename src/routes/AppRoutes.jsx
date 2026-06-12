import { Routes, Route, Navigate } from 'react-router-dom';

import UserLayout   from '../layouts/UserLayout';
import AdminLayout  from '../layouts/AdminLayout';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute';

// Public pages
import Home            from '../pages/Home/Home';
import Login           from '../pages/Login/Login';
import Register        from '../pages/Register/Register';
import ForgotPassword  from '../pages/ForgotPassword/ForgotPassword';
import ResetPassword   from '../pages/ResetPassword/ResetPassword';
import Products        from '../pages/Products/Products';
import ProductDetails  from '../pages/ProductDetails/ProductDetails';

// Protected user pages
import Cart     from '../pages/Cart/Cart';
import Checkout from '../pages/Checkout/Checkout';
import Orders   from '../pages/Orders/Orders';
import Profile  from '../pages/Profile/Profile';

// Admin pages
import AdminDashboard     from '../pages/AdminDashboard/AdminDashboard';
import ProductManagement  from '../pages/ProductManagement/ProductManagement';
import OrderManagement    from '../pages/OrderManagement/OrderManagement';

const AppRoutes = () => (
  <Routes>
    {/* Public routes — under UserLayout */}
    <Route element={<UserLayout />}>
      <Route path="/"              element={<Home />} />
      <Route path="/login"            element={<Login />} />
      <Route path="/register"         element={<Register />} />
      <Route path="/forgot-password"  element={<ForgotPassword />} />
      <Route path="/reset-password"   element={<ResetPassword />} />
      <Route path="/products"      element={<Products />} />
      <Route path="/products/:id"  element={<ProductDetails />} />

      {/* Protected user routes */}
      <Route path="/cart"     element={<ProtectedRoute><Cart /></ProtectedRoute>} />
      <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
      <Route path="/orders"   element={<ProtectedRoute><Orders /></ProtectedRoute>} />
      <Route path="/profile"  element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    </Route>

    {/* Admin routes — under AdminLayout, admin-only */}
    <Route
      path="/admin"
      element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}
    >
      <Route index                element={<AdminDashboard />} />
      <Route path="products"      element={<ProductManagement />} />
      <Route path="orders"        element={<OrderManagement />} />
    </Route>

    {/* Catch-all */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
