
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFBF7]">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-orange-600">
          Dorm Deals
        </h1>

        <div className="flex gap-6 items-center">
          <Link to="/buyer">Shop</Link>
          <Link to="/login">Login</Link>
          <Link to="/register"
            className="bg-orange-500 text-white px-5 py-2 rounded-lg">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-24 px-6">
        <h1 className="text-5xl font-bold text-slate-800 mb-5">
          Discover Amazing Deals on Campus
        </h1>

        <p className="text-lg text-slate-600 mb-8">
          Buy, sell and discover products made by your fellow students.
        </p>

        <Link to="/buyer"
          className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold">
          Explore Products
        </Link>
      </section>

      {/* Categories */}
      <section className="px-8 py-12">
        <h2 className="text-3xl font-bold text-center mb-10">
          Shop by Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {['Handmade & Crafts', 'Jewellery', 'Food & Snacks', 'Hostel Essentials'].map((item) => (
            <Link to="/categories"
              key={item}
              className="bg-white p-8 rounded-xl shadow-sm text-center font-semibold hover:shadow-md">
              {item}
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="px-8 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Trending Products
        </h2>
        <p className="text-slate-500">
          Discover products from talented student sellers.
        </p>
      </section>

    </div>
  );
}
