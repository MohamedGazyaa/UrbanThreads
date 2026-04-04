import { NavLink } from 'react-router';

const linkClass = ({ isActive }) =>
  `block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
    isActive
      ? 'bg-gray-900 text-white'
      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
  }`;

export default function ProfileSidebar() {
  return (
    <nav className="flex flex-col gap-1 w-48">
      <NavLink to="/profile/overview" className={linkClass}>Overview</NavLink>
      <NavLink to="/profile/orders" className={linkClass}>Orders</NavLink>
      <NavLink to="/profile/track-order" className={linkClass}>Track Order</NavLink>
      <NavLink to="/profile/loyalty" className={linkClass}>Loyalty</NavLink>
      <NavLink to="/profile/edit" className={linkClass}>Edit Profile</NavLink>
    </nav>
  );
}


