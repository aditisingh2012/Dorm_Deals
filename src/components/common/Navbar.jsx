import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUserMode } from '../../context/UserModeContext';
import { useCart } from '../../context/CartContext';
import Button from './Button';

export default function Navbar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();
  const { mode, toggleMode, isSeller } = useUserMode();
  const { cartCount } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleModeSwitch = () => {
    toggleMode();
    navigate(isSeller ? '/buyer' : '/seller');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-rose-500 tracking-tight">
          Dorm Deals
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crochet, Maggi, jewellery..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm focus:outline-none focus:border-rose-300"
          />
          <Button type="submit" variant="secondary">
            Search
          </Button>
        </form>

        {/* Nav Links */}
        <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-rose-500">Home</Link>
          <Link to="/categories" className="hover:text-rose-500">Categories</Link>
          <Link to="/rentals" className="hover:text-rose-500">Rent</Link>
          <Link to="/seller/add-product" className="hover:text-rose-500">Sell</Link>
          <Link to="/my-orders" className="hover:text-rose-500">Orders</Link>
        </nav>

        {/* Right Controls: Mode Switch, Cart, Auth */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleModeSwitch}
            className="rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-100 cursor-pointer"
            title="Switch between Buyer and Seller mode"
          >
            Mode: {mode === 'buyer' ? 'Buyer' : 'Seller'}
          </button>

          <Link
            to="/cart"
            className="relative text-sm font-medium text-slate-700 hover:text-rose-500"
          >
            Cart
            {cartCount > 0 && (
              <span className="ml-1 rounded-full bg-rose-500 px-1.5 py-0.5 text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <Link to="/profile">
              <Button variant="outline">{user.name}</Button>
            </Link>
          ) : (
            <Link to="/login">
              <Button variant="primary">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
