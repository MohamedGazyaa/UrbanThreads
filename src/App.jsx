import { Routes, Route, Navigate, useLocation } from 'react-router';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ProductsList from './pages/ProductsList';
import Product from './pages/Product';
import Profile from './pages/Profile';
import ProfileCompletion from './pages/ProfileCompletion';
import ProfileOrders from './components/Profile/ProfileOrders';
import TrackOrder from './components/Profile/TrackOrder';
import ProfileLoyalty from './components/Profile/ProfileLoyalty';
import ProfileOverview from './components/Profile/ProfileOverview';
import Cart from './pages/Cart';
import OrderSummary from './pages/OrderSummary';

const AUTH_ROUTES = ['/login', '/register'];
const PROFILE_FIELDS = ['nickname', 'firstName', 'lastName', 'email', 'gender', 'mobile', 'dateOfBirth'];

export function isProfileComplete(user) {
  return user && PROFILE_FIELDS.every((f) => user[f]);
}

function PrivateRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  return user ? children : <Navigate to="/login" replace />;
}

function GuestOnlyRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  return user ? <Navigate to="/" replace /> : children;
}

function App() {
  const { pathname } = useLocation();
  const user = useSelector((state) => state.auth.user);
  const showNavbar = user && !AUTH_ROUTES.includes(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<PrivateRoute><ProductsList /></PrivateRoute>} />
        <Route path="/login" element={<GuestOnlyRoute><Login /></GuestOnlyRoute>} />
        <Route path="/register" element={<GuestOnlyRoute><SignUp /></GuestOnlyRoute>} />
        <Route path="/products" element={<PrivateRoute><ProductsList /></PrivateRoute>} />
        <Route path="/product/:id" element={<PrivateRoute><Product /></PrivateRoute>} />
        <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
        <Route path="/order-summary" element={<PrivateRoute><OrderSummary /></PrivateRoute>} />
        <Route path="/profile/complete" element={<PrivateRoute><ProfileCompletion /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<ProfileOverview />} />
          <Route path="orders" element={<ProfileOrders />} />
          <Route path="track-order" element={<TrackOrder />} />
          <Route path="loyalty" element={<ProfileLoyalty />} />
          <Route path="edit" element={<ProfileCompletion />} />
        </Route>
        <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
      </Routes>
    </>
  );
}

export default App;


