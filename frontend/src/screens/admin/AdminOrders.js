import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllOrders, deliverOrder } from '../../slices/orderSlice';
import { Loader, Message } from '../../components/layout/UIComponents';

const AdminOrders = () => {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((s) => s.order);

  useEffect(() => { dispatch(fetchAllOrders()); }, [dispatch]);

  const deliverHandler = (id) => {
    if (window.confirm('Mark this order as delivered?')) {
      dispatch(deliverOrder(id)).then(() => dispatch(fetchAllOrders()));
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">All Orders ({orders.length})</h1>
      {loading ? <Loader /> : error ? <Message type="error">{error}</Message> : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['ID', 'Customer', 'Date', 'Total', 'Paid', 'Delivered', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs">{order._id.slice(-8)}</td>
                    <td className="px-4 py-3">{order.user?.name}</td>
                    <td className="px-4 py-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 font-semibold">${order.totalPrice.toFixed(2)}</td>
                    <td className="px-4 py-3">{order.isPaid ? <span className="badge-success">{new Date(order.paidAt).toLocaleDateString()}</span> : <span className="badge-danger">No</span>}</td>
                    <td className="px-4 py-3">{order.isDelivered ? <span className="badge-success">{new Date(order.deliveredAt).toLocaleDateString()}</span> : <span className="badge-danger">No</span>}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Link to={`/order/${order._id}`} className="btn-secondary text-xs py-1 px-3">View</Link>
                        {!order.isDelivered && (
                          <button onClick={() => deliverHandler(order._id)} className="btn-primary text-xs py-1 px-3">Mark Delivered</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
