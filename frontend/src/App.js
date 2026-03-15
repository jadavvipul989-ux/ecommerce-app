import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

import Header       from './components/layout/Header';
import Footer       from './components/layout/Footer';
import HomeScreen       from './screens/HomeScreen';
import ProductScreen    from './screens/ProductScreen';
import CartScreen       from './screens/CartScreen';
import LoginScreen      from './screens/LoginScreen';
import RegisterScreen   from './screens/RegisterScreen';
import ProfileScreen    from './screens/ProfileScreen';
import ShippingScreen   from './screens/ShippingScreen';
import PaymentScreen    from './screens/PaymentScreen';
import PlaceOrderScreen from './screens/PlaceOrderScreen';
import OrderScreen      from './screens/OrderScreen';
import AdminDashboard   from './screens/admin/AdminDashboard';
import AdminProducts    from './screens/admin/AdminProducts';
import AdminProductEdit from './screens/admin/AdminProductEdit';
import AdminOrders      from './screens/admin/AdminOrders';
import AdminUsers       from './screens/admin/AdminUsers';

// Route guards
const PrivateRoute = ({ children }) => {
  const { userInfo } = useSelector((state) => state.auth);
  return userInfo ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { userInfo } = useSelector((state) => state.auth);
  return userInfo?.isAdmin ? children : <Navigate to="/" replace />;
};

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <Routes>
          <Route path="/"                       element={<HomeScreen />} />
          <Route path="/search/:keyword"        element={<HomeScreen />} />
          <Route path="/page/:pageNumber"       element={<HomeScreen />} />
          <Route path="/product/:id"            element={<ProductScreen />} />
          <Route path="/cart"                   element={<CartScreen />} />
          <Route path="/login"                  element={<LoginScreen />} />
          <Route path="/register"               element={<RegisterScreen />} />
          <Route path="/profile"                element={<PrivateRoute><ProfileScreen /></PrivateRoute>} />
          <Route path="/shipping"               element={<PrivateRoute><ShippingScreen /></PrivateRoute>} />
          <Route path="/payment"                element={<PrivateRoute><PaymentScreen /></PrivateRoute>} />
          <Route path="/placeorder"             element={<PrivateRoute><PlaceOrderScreen /></PrivateRoute>} />
          <Route path="/order/:id"              element={<PrivateRoute><OrderScreen /></PrivateRoute>} />
          <Route path="/admin"                  element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/products"         element={<AdminRoute><AdminProducts /></AdminRoute>} />
          <Route path="/admin/products/:id/edit" element={<AdminRoute><AdminProductEdit /></AdminRoute>} />
          <Route path="/admin/orders"           element={<AdminRoute><AdminOrders /></AdminRoute>} />
          <Route path="/admin/users"            element={<AdminRoute><AdminUsers /></AdminRoute>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
