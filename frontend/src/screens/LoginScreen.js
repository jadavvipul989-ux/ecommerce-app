import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../slices/authSlice';
import { Loader, Message } from '../components/layout/UIComponents';

const LoginScreen = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const location  = useLocation();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const { userInfo, loading, error } = useSelector((s) => s.auth);
  const redirect = location.state?.from || '/';

  useEffect(() => {
    if (userInfo) navigate(redirect, { replace: true });
    return () => dispatch(clearError());
  }, [userInfo, navigate, redirect, dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-4xl text-[#e09080]">✦</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold text-[#5c4f57] mt-2">Welcome Back</h1>
          <p className="text-[#9b8891] mt-2">Sign in to your Nexiva account</p>
        </div>

        <div className="card p-8">
          {error && <Message type="error">{error}</Message>}
          <form onSubmit={submitHandler} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#5c4f57] mb-1.5">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#5c4f57] mb-1.5">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="••••••••" required />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base mt-2">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-4 text-center">
            <div className="flex items-center gap-3 my-4">
              <hr className="flex-1 border-[#f5ddb0]" />
              <span className="text-[#9b8891] text-xs">or</span>
              <hr className="flex-1 border-[#f5ddb0]" />
            </div>
            <p className="text-[#9b8891] text-sm">
              New to Nexiva?{' '}
              <Link to="/register" className="text-[#9b6670] font-semibold hover:underline">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
