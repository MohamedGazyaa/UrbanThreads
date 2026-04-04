import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet } from 'react-router';
import ProfileSidebar from '../components/Profile/ProfileSidebar';
import { fetchLoyaltyBalance } from '../features/auth/authSlice';

export default function Profile() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLoyaltyBalance());
  }, []);

  return (
    <div className="flex min-h-screen">
      <div className="w-56 shrink-0 bg-gray-100 border-r border-gray-200 pt-8 px-3">
        <ProfileSidebar />
      </div>
      <div className="flex-1 min-w-0 bg-white p-8">
        <Outlet />
      </div>
    </div>
  );
}


