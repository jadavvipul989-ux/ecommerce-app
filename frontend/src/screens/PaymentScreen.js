import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '../slices/cartSlice';
import { CheckoutSteps } from '../components/layout/UIComponents';

const METHODS = ['PayPal', 'Credit Card', 'Stripe', 'Cash on Delivery'];

const PaymentScreen = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { paymentMethod } = useSelector((s) => s.cart);
  const [method, setMethod] = useState(paymentMethod || 'PayPal');

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(method));
    navigate('/placeorder');
  };

  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps step1 step2 step3 />
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-6">Payment Method</h1>
        <form onSubmit={submitHandler} className="space-y-3">
          {METHODS.map((m) => (
            <label key={m} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${method === m ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
              <input
                type="radio"
                name="paymentMethod"
                value={m}
                checked={method === m}
                onChange={(e) => setMethod(e.target.value)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="font-medium">{m}</span>
              {m === 'PayPal' && <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Recommended</span>}
            </label>
          ))}

          <button type="submit" className="btn-primary w-full py-3 mt-4">Continue to Order Review →</button>
        </form>
      </div>
    </div>
  );
};

export default PaymentScreen;
