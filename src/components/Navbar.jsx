import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faCartShopping } from '@fortawesome/free-solid-svg-icons';
import UrbanThreadsLogo from '../assets/UrbanThreadsLogo.svg';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = useSelector((state) => state.auth.user);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200">
        <div className="w-full px-4 h-16 flex items-center justify-between">

          {/* Burger — mobile only */}
          <button
            className="lg:hidden text-gray-700 text-xl"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>

          {/* Logo */}
          <Link to="/products" aria-label="Go to home">
            <img src={UrbanThreadsLogo} alt="UrbanThreads" className="h-10 w-auto" />
          </Link>

          {/* Desktop nav links — centered */}
          <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-6">
            <NavLink to="/products" className={navLinkClass}>Home</NavLink>
            <NavLink to="/products" className={navLinkClass}>Products</NavLink>
          </nav>

          {/* Desktop right side */}
          <div className="hidden lg:flex items-center gap-4">
            {user && (
              <span className="text-sm text-gray-600">
                Hello,{' '}
                <span className="font-medium text-gray-900">
                  {user.nickname ?? user.email}
                </span>
              </span>
            )}
            <NavLink
              to="/cart"
              aria-label={`Cart, ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
              className="relative text-gray-700 hover:text-gray-900 transition-colors text-xl"
            >
              <FontAwesomeIcon icon={faCartShopping} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </NavLink>
          </div>

          {/* Spacer to keep logo centered on mobile */}
          <div className="lg:hidden w-7" />

        </div>
      </header>

      {/* Backdrop */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      {/* Sidebar drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <Link to="/products" onClick={() => setMenuOpen(false)}>
            <img src={UrbanThreadsLogo} alt="UrbanThreads" className="h-8 w-auto" />
          </Link>
          <button
            className="text-gray-700 text-xl"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Greeting */}
        {user && (
          <div className="px-6 pt-5 pb-2">
            <p className="text-sm text-gray-500">Hello,</p>
            <p className="font-semibold text-gray-900">{user.nickname ?? user.email}</p>
          </div>
        )}

        {/* Sidebar nav links */}
        <nav className="flex flex-col gap-1 px-6 py-4">
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `py-2 text-sm font-medium transition-colors ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`
            }
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `py-2 text-sm font-medium transition-colors ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`
            }
            onClick={() => setMenuOpen(false)}
          >
            Products
          </NavLink>
          <NavLink
            to="/cart"
            aria-label={`Cart, ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
            className={({ isActive }) =>
              `py-2 text-sm font-medium transition-colors ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`
            }
            onClick={() => setMenuOpen(false)}
          >
            <span className="flex items-center gap-2">
              <span className="relative">
                <FontAwesomeIcon icon={faCartShopping} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gray-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </span>
              Cart
            </span>
          </NavLink>
        </nav>
      </div>
    </>
  );
}
