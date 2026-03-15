import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createOrder } from '../slices/orderSlice';
import { clearCartItems } from '../slices/cartSlice';
import { CheckoutSteps, Message, Loader } from '../components/layout/UIComponents';

const PlaceOrderScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((s) => s.cart);
  const { order, success, loading, error } = useSelector((s) => s.order);

  useEffect(() => {
    if (success && order) {
      dispatch(clearCartItems());
      navigate(`/order/${order._id}`);
    }
  }, [success, order, navigate, dispatch]);

  const placeOrderHandler = () => {
    dispatch(createOrder({
      orderItems:      cart.cartItems,
      shippingAddress: cart.shippingAddress,
      paymentMethod:   cart.paymentMethod,
      itemsPrice:      cart.itemsPrice,
      taxPrice:        cart.taxPrice,
      shippingPrice:   cart.shippingPrice,
      totalPrice:      cart.totalPrice,
    }));
  };

  return (
    <div>
      <CheckoutSteps step1 step2 step3 step4 />
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Shipping */}
          <div className="card p-5">
            <h2 className="text-lg font-bold mb-2">📦 Shipping Address</h2>
            <p className="text-gray-600">
              {cart.shippingAddress.address}, {cart.shippingAddress.city},{' '}
              {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
            </p>
          </div>

          {/* Payment */}
          <div className="card p-5">
            <h2 className="text-lg font-bold mb-2">💳 Payment Method</h2>
            <p className="text-gray-600">{cart.paymentMethod}</p>
          </div>

          {/* Items */}
          <div className="card p-5">
            <h2 className="text-lg font-bold mb-4">🛍️ Order Items</h2>
            <div className="space-y-3">
              {cart.cartItems.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1">
                    <Link to={`/product/${item._id}`} className="text-blue-600 hover:underline font-medium text-sm">{item.name}</Link>
                  </div>
                  <span className="text-sm text-gray-600">{item.qty} × ${item.price.toFixed(2)} = <strong>${(item.qty * item.price).toFixed(2)}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="card p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-600">Items</span><span>${Number(cart.itemsPrice).toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Shipping</span><span>{Number(cart.shippingPrice) === 0 ? 'FREE' : `$${Number(cart.shippingPrice).toFixed(2)}`}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">Tax</span><span>${Number(cart.taxPrice).toFixed(2)}</span></div>
            <hr />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-blue-600">${Number(cart.totalPrice).toFixed(2)}</span>
            </div>
          </div>

          {error && <Message type="error">{error}</Message>}
          {loading && <Loader size="sm" />}

          <button
            onClick={placeOrderHandler}
            disabled={cart.cartItems.length === 0 || loading}
            className="btn-primary w-full py-3 mt-5 text-lg"
          >
            Place Order
          </button>
          <p className="text-xs text-gray-400 text-center mt-3">By placing your order, you agree to our Terms of Service.</p>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderScreen;
