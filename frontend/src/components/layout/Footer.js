import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ background: 'linear-gradient(135deg, #5c4f57 0%, #9b6670 100%)' }} className="text-white mt-auto">
    <div className="container mx-auto px-4 max-w-7xl py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl text-[#f5ddb0]">✦</span>
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl font-bold text-white">Nexiva</span>
          </div>
          <p className="text-[#f5ddb0] text-sm leading-relaxed">
            Curated collections for the discerning shopper. Quality, style, and elegance in every product.
          </p>
        </div>
        {/* Links */}
        <div>
          <h4 className="font-semibold text-[#f5ddb0] mb-3 text-sm uppercase tracking-wider">Shop</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link to="/" className="hover:text-[#f5ddb0] transition-colors">All Products</Link></li>
            <li><Link to="/search/" className="hover:text-[#f5ddb0] transition-colors">New Arrivals</Link></li>
            <li><Link to="/cart" className="hover:text-[#f5ddb0] transition-colors">My Cart</Link></li>
          </ul>
        </div>
        {/* Account */}
        <div>
          <h4 className="font-semibold text-[#f5ddb0] mb-3 text-sm uppercase tracking-wider">Account</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link to="/login" className="hover:text-[#f5ddb0] transition-colors">Sign In</Link></li>
            <li><Link to="/register" className="hover:text-[#f5ddb0] transition-colors">Register</Link></li>
            <li><Link to="/profile" className="hover:text-[#f5ddb0] transition-colors">My Orders</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20 pt-6 text-center">
        <p className="text-white/60 text-sm">© {new Date().getFullYear()} Nexiva. All rights reserved.</p>
        <p className="text-white/40 text-xs mt-1">Built with React · Redux Toolkit · Node.js · MongoDB</p>
      </div>
    </div>
  </footer>
);

export default Footer;
