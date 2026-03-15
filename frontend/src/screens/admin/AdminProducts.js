import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, createProduct, deleteProduct, resetProductState } from '../../slices/productSlice';
import { Loader, Message } from '../../components/layout/UIComponents';

const AdminProducts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading, error, success } = useSelector((s) => s.product);

  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      // Navigate to the newly created product's edit page
      dispatch(resetProductState());
    }
  }, [success, dispatch]);

  const createHandler = async () => {
    if (window.confirm('Create a new sample product?')) {
      const result = await dispatch(createProduct());
      if (result.payload?._id) {
        navigate(`/admin/products/${result.payload._id}/edit`);
      }
    }
  };

  const deleteHandler = (id) => {
    if (window.confirm('Delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <button onClick={createHandler} className="btn-primary flex items-center gap-2">
          <span>+</span> Create Product
        </button>
      </div>

      {loading ? <Loader /> : error ? <Message type="error">{error}</Message> : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Image', 'Name', 'Price', 'Category', 'Brand', 'Stock', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 font-semibold text-gray-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/48?text=N/A'; }} />
                    </td>
                    <td className="px-4 py-3 font-medium max-w-[200px] truncate">{product.name}</td>
                    <td className="px-4 py-3 font-semibold text-blue-600">${product.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-gray-500">{product.category}</td>
                    <td className="px-4 py-3 text-gray-500">{product.brand}</td>
                    <td className="px-4 py-3">
                      {product.countInStock > 0
                        ? <span className="badge-success">{product.countInStock}</span>
                        : <span className="badge-danger">Out</span>
                      }
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Link to={`/admin/products/${product._id}/edit`} className="btn-secondary text-xs py-1 px-3">Edit</Link>
                        <button onClick={() => deleteHandler(product._id)} className="btn-danger text-xs py-1 px-3">Delete</button>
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

export default AdminProducts;
