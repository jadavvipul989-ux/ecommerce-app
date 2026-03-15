import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveShippingAddress } from '../slices/cartSlice';
import { CheckoutSteps } from '../components/layout/UIComponents';

const ShippingScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { shippingAddress } = useSelector((s) => s.cart);

  const [address,    setAddress]    = useState(shippingAddress.address    || '');
  const [city,       setCity]       = useState(shippingAddress.city       || '');
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
  const [country,    setCountry]    = useState(shippingAddress.country    || '');

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(saveShippingAddress({ address, city, postalCode, country }));
    navigate('/payment');
  };

  return (
    <div className="max-w-lg mx-auto">
      <CheckoutSteps step1 step2 />
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-6">Shipping Address</h1>
        <form onSubmit={submitHandler} className="space-y-4">
          {[
            { label: 'Street Address', val: address,    set: setAddress,    ph: '123 Main St' },
            { label: 'City',           val: city,       set: setCity,       ph: 'New York' },
            { label: 'Postal Code',    val: postalCode, set: setPostalCode, ph: '10001' },
            { label: 'Country',        val: country,    set: setCountry,    ph: 'United States' },
          ].map(({ label, val, set, ph }) => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input type="text" value={val} onChange={(e) => set(e.target.value)} className="input-field" placeholder={ph} required />
            </div>
          ))}
          <button type="submit" className="btn-primary w-full py-3 mt-2">Continue to Payment →</button>
        </form>
      </div>
    </div>
  );
};

export default ShippingScreen;
