import React from 'react';
import { Link } from 'react-router-dom';
import { Rating } from '../layout/UIComponents';

const ProductCard = ({ product }) => (
  <div className="card hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
    <Link to={`/product/${product._id}`}>
      <div className="relative overflow-hidden h-56" style={{ background: '#fdf6ee' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Nexiva'; }}
        />
        {product.countInStock === 0 && (
          <div className="absolute inset-0 bg-[#5c4f57]/60 flex items-center justify-center">
            <span className="bg-[#9b6670] text-white px-4 py-1 rounded-full text-sm font-semibold">Sold Out</span>
          </div>
        )}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="bg-[#f5ddb0] text-[#5c4f57] text-xs px-2 py-1 rounded-full font-medium capitalize">
            {product.category}
          </span>
        </div>
      </div>
    </Link>
    <div className="p-4">
      <Link to={`/product/${product._id}`}>
        <h3 className="font-semibold text-[#5c4f57] hover:text-[#9b6670] transition-colors line-clamp-2 mb-1 text-sm leading-snug"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {product.name}
        </h3>
      </Link>
      <Rating value={product.rating} numReviews={product.numReviews} />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xl font-bold text-[#9b6670]">${product.price.toFixed(2)}</span>
        <Link to={`/product/${product._id}`}
          className="text-xs bg-[#f5ddb0] hover:bg-[#e09080] hover:text-white text-[#5c4f57] px-3 py-1 rounded-full transition-colors font-medium">
          View →
        </Link>
      </div>
    </div>
  </div>
);

export default ProductCard;
