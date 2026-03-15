import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../slices/authSlice';
import { Message } from '../components/layout/UIComponents';

const RegisterScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [matchError, setMatchError] = useState('');
  const { userInfo, loading, error } = useSelector((s) => s.auth);

  useEffect(() => {
    if (userInfo) navigate('/');
    return () => dispatch(clearError());
  }, [userInfo, navigate, dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirm) { setMatchError('Passwords do not match'); return; }
    setMatchError('');
    dispatch(register({ name, email, password }));
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-4xl text-[#e09080]">✦</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold text-[#5c4f57] mt-2">Join Nexiva</h1>
          <p className="text-[#9b8891] mt-2">Create your account today</p>
        </div>

        <div className="card p-8">
          {error      && <Message type="error">{error}</Message>}
          {matchError && <Message type="error">{matchError}</Message>}

          <form onSubmit={submitHandler} className="space-y-4">
            {[
              { label: 'Full Name',        type: 'text',     val: name,     set: setName,     ph: 'Jane Doe' },
              { label: 'Email Address',    type: 'email',    val: email,    set: setEmail,    ph: 'you@example.com' },
              { label: 'Password',         type: 'password', val: password, set: setPassword, ph: '••••••••' },
              { label: 'Confirm Password', type: 'password', val: confirm,  set: setConfirm,  ph: '••••••••' },
            ].map(({ label, type, val, set, ph }) => (
              <div key={label}>
                <label className="block text-sm font-semibold text-[#5c4f57] mb-1.5">{label}</label>
                <input type={type} value={val} onChange={(e) => set(e.target.value)} className="input-field" placeholder={ph} required />
              </div>
            ))}
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base mt-2">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-[#9b8891] mt-5 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-[#9b6670] font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;
