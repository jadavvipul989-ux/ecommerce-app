import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../slices/cartSlice';
import { Message } from '../components/layout/UIComponents';

const CartScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems, itemsPrice, taxPrice, shippingPrice, totalPrice } = useSelector((s) => s.cart);

  const removeHandler  = (id)  => dispatch(removeFromCart(id));
  const updateQtyHandler = (item, qty) => dispatch(addToCart({ ...item, qty }));

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-8xl mb-4">🛒</div>
          <p className="text-xl text-gray-500 mb-4">Your cart is empty</p>
          <Link to="/" className="btn-primary">Continue Shopping</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="card p-4 flex gap-4 items-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/80?text=N/A'; }}
                />
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item._id}`} className="font-semibold text-gray-900 hover:text-blue-600 line-clamp-1">
                    {item.name}
                  </Link>
                  <p className="text-blue-600 font-bold">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={item.qty}
                    onChange={(e) => updateQtyHandler(item, Number(e.target.value))}
                    className="border rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {[...Array(Math.min(item.countInStock, 10)).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>{x + 1}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => removeHandler(item._id)}
                    className="text-red-500 hover:text-red-700 p-1 transition-colors"
                    title="Remove"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="card p-6 h-fit">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>${Number(itemsPrice).toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span>{Number(shippingPrice) === 0 ? <span className="text-green-600 font-semibold">FREE</span> : `$${Number(shippingPrice).toFixed(2)}`}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Tax (15%)</span><span>${Number(taxPrice).toFixed(2)}</span></div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-blue-600">${Number(totalPrice).toFixed(2)}</span>
              </div>
            </div>
            {Number(shippingPrice) === 0 && (
              <p className="text-xs text-green-600 mt-2">🎉 You qualify for free shipping!</p>
            )}
            <button
              onClick={() => navigate('/shipping')}
              className="btn-primary w-full mt-6 py-3"
            >
              Proceed to Checkout
            </button>
            <Link to="/" className="btn-secondary block text-center mt-3 text-sm">Continue Shopping</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartScreen;
