import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../slices/authSlice';

const Header = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const [keyword, setKeyword]   = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) navigate(`/search/${keyword.trim()}`);
    else navigate('/');
  };

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  return (
    <header style={{ background: 'linear-gradient(135deg, #5c4f57 0%, #9b6670 100%)' }} className="text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-2xl">✦</span>
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-bold tracking-wide text-white">
              Nexiva
            </span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-6 max-w-md">
            <div className="flex w-full">
              <input
                type="text"
                placeholder="Search for products..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="flex-1 px-4 py-2 rounded-l-full text-[#5c4f57] bg-[#fdf6ee] focus:outline-none text-sm placeholder-[#9b8891]"
              />
              <button type="submit" className="bg-[#e09080] hover:bg-[#f5ddb0] hover:text-[#5c4f57] px-5 py-2 rounded-r-full transition-colors font-semibold text-sm text-white">
                Search
              </button>
            </div>
          </form>

          {/* Nav */}
          <nav className="flex items-center gap-5">
            {/* Cart */}
            <Link to="/cart" className="relative hover:text-[#f5ddb0] transition-colors flex items-center gap-1 text-sm font-medium">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#f5ddb0] text-[#5c4f57] text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User menu */}
            {userInfo ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-1.5 hover:text-[#f5ddb0] transition-colors font-medium text-sm"
                >
                  <div className="w-7 h-7 rounded-full bg-[#e09080] flex items-center justify-center font-bold text-white text-xs">
                    {userInfo.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline">{userInfo.name.split(' ')[0]}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {menuOpen && (
                  <div
                    className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl py-2 z-50 border border-[#f5ddb0]"
                    onMouseLeave={() => setMenuOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-[#f5ddb0] mb-1">
                      <p className="text-xs text-[#9b8891]">Signed in as</p>
                      <p className="text-sm font-semibold text-[#5c4f57] truncate">{userInfo.email}</p>
                    </div>
                    <Link to="/profile" className="block px-4 py-2 text-[#5c4f57] hover:bg-[#fdf6ee] transition-colors text-sm" onClick={() => setMenuOpen(false)}>My Profile</Link>
                    {userInfo.isAdmin && (
                      <>
                        <div className="px-4 py-1"><p className="text-xs text-[#9b8891] font-semibold uppercase tracking-wider">Admin</p></div>
                        <Link to="/admin" className="block px-4 py-2 text-[#5c4f57] hover:bg-[#fdf6ee] transition-colors text-sm" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                        <Link to="/admin/products" className="block px-4 py-2 text-[#5c4f57] hover:bg-[#fdf6ee] transition-colors text-sm" onClick={() => setMenuOpen(false)}>Products</Link>
                        <Link to="/admin/orders" className="block px-4 py-2 text-[#5c4f57] hover:bg-[#fdf6ee] transition-colors text-sm" onClick={() => setMenuOpen(false)}>Orders</Link>
                        <Link to="/admin/users" className="block px-4 py-2 text-[#5c4f57] hover:bg-[#fdf6ee] transition-colors text-sm" onClick={() => setMenuOpen(false)}>Users</Link>
                      </>
                    )}
                    <hr className="my-1 border-[#f5ddb0]" />
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-[#9b6670] hover:bg-[#fdf6ee] transition-colors text-sm font-medium">Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-1.5 bg-[#e09080] hover:bg-[#f5ddb0] hover:text-[#5c4f57] text-white px-4 py-1.5 rounded-full transition-colors text-sm font-semibold">
                Sign In
              </Link>
            )}
          </nav>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearch} className="md:hidden pb-3">
          <div className="flex">
            <input type="text" placeholder="Search Nexiva..." value={keyword} onChange={(e) => setKeyword(e.target.value)}
              className="flex-1 px-4 py-2 rounded-l-full text-[#5c4f57] bg-[#fdf6ee] text-sm focus:outline-none placeholder-[#9b8891]" />
            <button type="submit" className="bg-[#e09080] px-4 py-2 rounded-r-full text-sm font-semibold">Go</button>
          </div>
        </form>
      </div>
    </header>
  );
};

export default Header;
