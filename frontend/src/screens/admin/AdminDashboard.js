import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllOrders } from '../../slices/orderSlice';
import { fetchProducts } from '../../slices/productSlice';
import { Loader } from '../../components/layout/UIComponents';

const StatCard = ({ label, value, icon, to, gradient }) => (
  <Link to={to} className="card p-6 flex items-center gap-4 hover:shadow-md transition-all hover:-translate-y-0.5 group">
    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0"
      style={{ background: gradient }}>
      {icon}
    </div>
    <div>
      <p className="text-3xl font-bold text-[#5c4f57]">{value}</p>
      <p className="text-[#9b8891] text-sm">{label}</p>
    </div>
  </Link>
);

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { orders } = useSelector((s) => s.order);
  const { products } = useSelector((s) => s.product);

  useEffect(() => {
    dispatch(fetchAllOrders());
    dispatch(fetchProducts({}));
  }, [dispatch]);

  const revenue = orders.reduce((acc, o) => (o.isPaid ? acc + o.totalPrice : acc), 0);

  return (
    <div>
      <div className="mb-8">
        <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl font-bold text-[#5c4f57]">Admin Dashboard</h1>
        <p className="text-[#9b8891] mt-1">Welcome back — here's what's happening at Nexiva.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <StatCard label="Total Revenue"  value={`$${revenue.toFixed(0)}`} icon="💰" to="/admin/orders"   gradient="linear-gradient(135deg,#f5ddb0,#e09080)" />
        <StatCard label="Total Orders"   value={orders.length}            icon="📦" to="/admin/orders"   gradient="linear-gradient(135deg,#e09080,#9b6670)" />
        <StatCard label="Total Products" value={products.length}          icon="🛍️" to="/admin/products" gradient="linear-gradient(135deg,#9b6670,#9b8891)" />
        <StatCard label="Pending Orders" value={orders.filter(o => !o.isDelivered).length} icon="⏳" to="/admin/orders" gradient="linear-gradient(135deg,#9b8891,#5c4f57)" />
      </div>

      <div className="card p-6">
        <div className="flex justify-between items-center mb-5">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-bold text-[#5c4f57]">Recent Orders</h2>
          <Link to="/admin/orders" className="text-[#9b6670] hover:underline text-sm font-semibold">View all →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: '#fdf6ee' }}>
                {['Order ID', 'Customer', 'Date', 'Total', 'Paid', 'Delivered'].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-[#9b8891] text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5ddb0]">
              {orders.slice(0, 5).map((order) => (
                <tr key={order._id} className="hover:bg-[#fdf6ee] transition-colors">
                  <td className="px-4 py-3"><Link to={`/order/${order._id}`} className="text-[#9b6670] hover:underline font-mono text-xs">{order._id.slice(-8)}</Link></td>
                  <td className="px-4 py-3 text-[#5c4f57]">{order.user?.name}</td>
                  <td className="px-4 py-3 text-[#9b8891]">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-bold text-[#9b6670]">${order.totalPrice.toFixed(2)}</td>
                  <td className="px-4 py-3">{order.isPaid ? <span className="badge-success">Yes</span> : <span className="badge-danger">No</span>}</td>
                  <td className="px-4 py-3">{order.isDelivered ? <span className="badge-success">Yes</span> : <span className="badge-danger">No</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
