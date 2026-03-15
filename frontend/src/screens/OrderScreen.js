import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderById } from '../slices/orderSlice';
import { Loader, Message } from '../components/layout/UIComponents';

const OrderScreen = () => {
  const { id }   = useParams();
  const dispatch = useDispatch();
  const { order, loading, error } = useSelector((s) => s.order);

  useEffect(() => { dispatch(fetchOrderById(id)); }, [dispatch, id]);

  if (loading) return <Loader />;
  if (error)   return <Message type="error">{error}</Message>;
  if (!order)  return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Order <span className="text-blue-600 font-mono text-lg">{order._id}</span></h1>
        {order.isPaid
          ? <span className="badge-success text-sm px-3 py-1">✓ Paid on {new Date(order.paidAt).toLocaleDateString()}</span>
          : <span className="badge-danger text-sm px-3 py-1">Unpaid</span>
        }
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-5">
            <h2 className="font-bold text-lg mb-3">📦 Shipping</h2>
            <p className="text-gray-700"><strong>Name:</strong> {order.user?.name}</p>
            <p className="text-gray-700"><strong>Email:</strong> {order.user?.email}</p>
            <p className="text-gray-700 mt-2">
              {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
              {order.shippingAddress.postalCode}, {order.shippingAddress.country}
            </p>
            <div className="mt-3">
              {order.isDelivered
                ? <span className="badge-success">Delivered on {new Date(order.deliveredAt).toLocaleDateString()}</span>
                : <span className="badge-danger">Not yet delivered</span>
              }
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-bold text-lg mb-3">💳 Payment</h2>
            <p className="text-gray-700">Method: <strong>{order.paymentMethod}</strong></p>
          </div>

          <div className="card p-5">
            <h2 className="font-bold text-lg mb-4">🛍️ Order Items</h2>
            <div className="space-y-3">
              {order.orderItems.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1">
                    <Link to={`/product/${item.product}`} className="text-blue-600 hover:underline font-medium text-sm">{item.name}</Link>
                  </div>
                  <span className="text-sm text-gray-600">{item.qty} × ${item.price.toFixed(2)} = <strong>${(item.qty * item.price).toFixed(2)}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="card p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-600">Items</span><span>${order.itemsPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : `$${order.shippingPrice.toFixed(2)}`}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
            <hr />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-blue-600">${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {!order.isPaid && (
            <div className="mt-5 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center text-sm text-yellow-700">
              <p className="font-semibold">Payment Pending</p>
              <p className="mt-1 opacity-75">Complete payment via {order.paymentMethod}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderScreen;
