import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, createReview, resetProductState } from '../slices/productSlice';
import { addToCart } from '../slices/cartSlice';
import { Loader, Message, Rating } from '../components/layout/UIComponents';

const ProductScreen = () => {
  const { id }    = useParams();
  const dispatch  = useDispatch();
  const navigate  = useNavigate();

  const { product, loading, error, success } = useSelector((s) => s.product);
  const { userInfo } = useSelector((s) => s.auth);

  const [qty, setQty]         = useState(1);
  const [rating, setRating]   = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => dispatch(resetProductState());
  }, [dispatch, id]);

  useEffect(() => {
    if (success) {
      dispatch(fetchProductById(id));
      dispatch(resetProductState());
      setComment('');
    }
  }, [success, dispatch, id]);

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate('/cart');
  };

  const submitReviewHandler = (e) => {
    e.preventDefault();
    dispatch(createReview({ id, review: { rating, comment } }));
  };

  if (loading) return <Loader />;
  if (error)   return <Message type="error">{error}</Message>;
  if (!product) return null;

  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn-secondary mb-6 text-sm">← Go Back</button>

      <div className="grid md:grid-cols-2 gap-8 mb-10">
        {/* Image */}
        <div className="card overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=No+Image'; }}
          />
        </div>

        {/* Details */}
        <div className="space-y-4">
          <div>
            <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">{product.category}</span>
            <h1 className="text-3xl font-bold text-gray-900 mt-1">{product.name}</h1>
            <p className="text-gray-500 text-sm">by {product.brand}</p>
          </div>

          <Rating value={product.rating} numReviews={product.numReviews} />

          <p className="text-4xl font-bold text-blue-600">${product.price?.toFixed(2)}</p>

          <p className="text-gray-600">{product.description}</p>

          <div className="card p-5 space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Status</span>
              {product.countInStock > 0
                ? <span className="badge-success">In Stock ({product.countInStock})</span>
                : <span className="badge-danger">Out of Stock</span>
              }
            </div>

            {product.countInStock > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Quantity</span>
                <select
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="input-field w-24"
                >
                  {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>{x + 1}</option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={addToCartHandler}
              disabled={product.countInStock === 0}
              className="btn-primary w-full py-3 text-lg"
            >
              {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
          {product.reviews?.length === 0 ? (
            <Message type="info">No reviews yet. Be the first!</Message>
          ) : (
            <div className="space-y-4">
              {product.reviews.map((review) => (
                <div key={review._id} className="card p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold">{review.name}</span>
                    <span className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</span>
                  </div>
                  <Rating value={review.rating} />
                  <p className="text-gray-600 mt-2 text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Write a Review</h2>
          {userInfo ? (
            <form onSubmit={submitReviewHandler} className="card p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="input-field">
                  <option value={5}>5 — Excellent</option>
                  <option value={4}>4 — Good</option>
                  <option value={3}>3 — Average</option>
                  <option value={2}>2 — Poor</option>
                  <option value={1}>1 — Terrible</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                <textarea
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="input-field resize-none"
                  placeholder="Share your experience..."
                  required
                />
              </div>
              <button type="submit" className="btn-primary w-full">Submit Review</button>
            </form>
          ) : (
            <Message type="info">
              Please <a href="/login" className="underline font-semibold">sign in</a> to write a review.
            </Message>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductScreen;
