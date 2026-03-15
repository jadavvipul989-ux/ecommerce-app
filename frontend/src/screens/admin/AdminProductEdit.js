import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, updateProduct, resetProductState } from '../../slices/productSlice';
import { Loader, Message } from '../../components/layout/UIComponents';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Other'];

const AdminProductEdit = () => {
  const { id }    = useParams();
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { product, loading, error, success } = useSelector((s) => s.product);

  const [name,         setName]         = useState('');
  const [price,        setPrice]        = useState(0);
  const [image,        setImage]        = useState('');
  const [brand,        setBrand]        = useState('');
  const [category,     setCategory]     = useState('Electronics');
  const [countInStock, setCountInStock] = useState(0);
  const [description,  setDescription]  = useState('');

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => dispatch(resetProductState());
  }, [dispatch, id]);

  useEffect(() => {
    if (product && product._id === id) {
      setName(product.name);
      setPrice(product.price);
      setImage(product.image);
      setBrand(product.brand);
      setCategory(product.category);
      setCountInStock(product.countInStock);
      setDescription(product.description);
    }
  }, [product, id]);

  useEffect(() => {
    if (success) {
      dispatch(resetProductState());
      navigate('/admin/products');
    }
  }, [success, navigate, dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(updateProduct({ _id: id, name, price: Number(price), image, brand, category, countInStock: Number(countInStock), description }));
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => navigate('/admin/products')} className="btn-secondary mb-5 text-sm">← Back to Products</button>
      <div className="card p-8">
        <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
        {error && <Message type="error">{error}</Message>}

        <form onSubmit={submitHandler} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
              <input type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Count In Stock</label>
              <input type="number" min="0" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
              <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input type="text" value={image} onChange={(e) => setImage(e.target.value)} className="input-field" placeholder="https://example.com/image.jpg" />
              {image && <img src={image} alt="preview" className="mt-2 h-32 object-cover rounded-lg" onError={(e) => { e.target.style.display='none'; }} />}
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className="input-field resize-none" required />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1 py-2.5">Save Changes</button>
            <button type="button" onClick={() => navigate('/admin/products')} className="btn-secondary flex-1 py-2.5">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminProductEdit;
