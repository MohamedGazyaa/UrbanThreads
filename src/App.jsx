import { Routes, Route, Navigate, useLocation } from 'react-router';
import { useSelector } from 'react-redux';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ProductsList from './pages/ProductsList';
import Product from './pages/Product';
import ProfileCompletion from './pages/ProfileCompletion';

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

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<PrivateRoute><ProductsList /></PrivateRoute>} />
        <Route path="/login" element={<GuestOnlyRoute><Login /></GuestOnlyRoute>} />
        <Route path="/register" element={<GuestOnlyRoute><SignUp /></GuestOnlyRoute>} />
        <Route path="/products" element={<PrivateRoute><ProductsList /></PrivateRoute>} />
        <Route path="/product/:id" element={<PrivateRoute><Product /></PrivateRoute>} />
        <Route path="/profile/complete" element={<PrivateRoute><ProfileCompletion /></PrivateRoute>} />
        <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
      </Routes>
    </>
  );
}

export default App;
