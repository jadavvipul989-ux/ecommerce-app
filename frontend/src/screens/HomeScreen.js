import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProducts } from '../slices/productSlice';
import ProductCard from '../components/product/ProductCard';
import { Loader, Message, Paginate } from '../components/layout/UIComponents';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys'];

const HomeScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { keyword, pageNumber = 1 } = useParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { products, loading, error, page, pages } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProducts({
      keyword:    keyword || '',
      pageNumber: Number(pageNumber),
      category:   selectedCategory === 'All' ? '' : selectedCategory,
    }));
  }, [dispatch, keyword, pageNumber, selectedCategory]);

  return (
    <div>
      {/* Hero Banner */}
      {!keyword && (
        <div className="rounded-3xl overflow-hidden mb-10 relative"
          style={{ background: 'linear-gradient(135deg, #5c4f57 0%, #9b6670 60%, #e09080 100%)' }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #f5ddb0 0%, transparent 60%), radial-gradient(circle at 80% 20%, #e09080 0%, transparent 50%)' }} />
          <div className="relative z-10 px-10 py-16 text-center">
            <p className="text-[#f5ddb0] text-sm font-semibold uppercase tracking-widest mb-3">Welcome to</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Nexiva
            </h1>
            <p className="text-[#f5ddb0] text-lg max-w-lg mx-auto leading-relaxed">
              Curated collections for those who appreciate quality, style, and elegance.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <button onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#f5ddb0] text-[#5c4f57] px-8 py-3 rounded-full font-semibold hover:bg-white transition-colors shadow-lg">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      )}

      {keyword && (
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-bold text-[#5c4f57]">
            Results for "{keyword}"
          </h2>
          <button onClick={() => navigate('/')} className="btn-secondary text-sm">← Back</button>
        </div>
      )}

      {/* Category Pills */}
      <div id="products" className="flex gap-2 flex-wrap mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedCategory === cat
                ? 'text-white shadow-md'
                : 'bg-white text-[#9b8891] border border-[#f5ddb0] hover:border-[#e09080]'
            }`}
            style={selectedCategory === cat ? { background: 'linear-gradient(135deg, #9b6670, #e09080)' } : {}}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message type="error">{error}</Message>
      ) : products.length === 0 ? (
        <Message type="info">No products found. Try a different search or category.</Message>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <Paginate
            pages={pages}
            page={page}
            keyword={keyword}
            onPageChange={(p) => navigate(keyword ? `/search/${keyword}/page/${p}` : `/page/${p}`)}
          />
        </>
      )}
    </div>
  );
};

export default HomeScreen;
