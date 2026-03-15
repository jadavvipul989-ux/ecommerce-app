import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../slices/authSlice';
import { fetchMyOrders } from '../slices/orderSlice';
import { Loader, Message } from '../components/layout/UIComponents';
import { Link } from 'react-router-dom';

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const { userInfo, loading, error } = useSelector((s) => s.auth);
  const { myOrders } = useSelector((s) => s.order);

  const [name, setName]         = useState(userInfo?.name || '');
  const [email, setEmail]       = useState(userInfo?.email || '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [matchErr, setMatchErr] = useState('');
  const [saved, setSaved]       = useState(false);

  useEffect(() => { dispatch(fetchMyOrders()); }, [dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (password && password !== confirm) { setMatchErr('Passwords do not match'); return; }
    setMatchErr('');
    dispatch(updateProfile({ name, email, password })).then(() => setSaved(true));
  };

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {/* Profile Form */}
      <div className="md:col-span-1">
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-5">My Profile</h2>
          {error && <Message type="error">{error}</Message>}
          {matchErr && <Message type="error">{matchErr}</Message>}
          {saved && <Message type="success">Profile updated!</Message>}

          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setSaved(false); }} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password <span className="text-gray-400 font-normal">(optional)</span></label>
              <input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setSaved(false); }} className="input-field" placeholder="Leave blank to keep current" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input type="password" value={confirm} onChange={(e) => { setConfirm(e.target.value); setSaved(false); }} className="input-field" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-2.5">
              {loading ? 'Saving...' : 'Update Profile'}
            </button>
          </form>
        </div>
      </div>

      {/* Order History */}
      <div className="md:col-span-2">
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-5">Order History</h2>
          {myOrders.length === 0 ? (
            <Message type="info">You have no orders yet. <Link to="/" className="underline">Start shopping!</Link></Message>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {['Order ID', 'Date', 'Total', 'Paid', 'Delivered', ''].map((h) => (
                      <th key={h} className="text-left px-3 py-2 font-semibold text-gray-600">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {myOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="px-3 py-2 font-mono text-xs">{order._id.slice(-8)}</td>
                      <td className="px-3 py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="px-3 py-2 font-semibold">${order.totalPrice.toFixed(2)}</td>
                      <td className="px-3 py-2">{order.isPaid ? <span className="badge-success">Paid</span> : <span className="badge-danger">Unpaid</span>}</td>
                      <td className="px-3 py-2">{order.isDelivered ? <span className="badge-success">Delivered</span> : <span className="badge-danger">Pending</span>}</td>
                      <td className="px-3 py-2"><Link to={`/order/${order._id}`} className="text-blue-600 hover:underline font-medium">Details</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
