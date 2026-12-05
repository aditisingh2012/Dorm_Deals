import { Routes, Route, Link } from 'react-router-dom';
import RentalProducts from "../pages/rental/RentalProducts";
import SellerDashboard from '../pages/seller/SellerDashboard';
import BuyerDashboard from '../pages/buyer/BuyerDashboard';
import Home from '../pages/Home';
function Placeholder({ title }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-semibold text-slate-700 mb-6">
        {title}
      </h1>

      {title.includes("Home") && (
        <Link
          to="/rentals"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Explore Rental Products
        </Link>
      )}
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Home & System */}
      <Route path="/" element={<Home />} />
      <Route path="/profile" element={<Placeholder title="My Profile" />} />
      <Route path="/restricted" element={<Placeholder title="Access Restricted" />} />

      {/* Auth */}
      <Route path="/welcome" element={<Placeholder title="Welcome" />} />
      <Route path="/login" element={<Placeholder title="Login" />} />
      <Route path="/register" element={<Placeholder title="Register" />} />
      <Route path="/forgot-password" element={<Placeholder title="Forgot Password" />} />
      <Route path="/verify-email" element={<Placeholder title="Verify Email" />} />
      <Route path="/select-mode" element={<Placeholder title="Select Mode" />} />

      {/* Buyer */}
      <Route path="/buyer" element={<BuyerDashboard />} />
      <Route path="/products" element={<Placeholder title="All Products" />} />
      <Route path="/categories" element={<Placeholder title="Categories" />} />
      <Route path="/products/:id" element={<Placeholder title="Product Details" />} />
      <Route path="/search" element={<Placeholder title="Search Results" />} />
      <Route path="/cart" element={<Placeholder title="Cart" />} />
      <Route path="/checkout" element={<Placeholder title="Checkout" />} />
      <Route path="/my-orders" element={<Placeholder title="My Orders" />} />

      {/* Seller */}
      <Route path="/seller" element={<SellerDashboard />} />
      <Route path="/seller/add-product" element={<Placeholder title="Add Product" />} />
      <Route path="/seller/edit-product/:id" element={<Placeholder title="Edit Product" />} />
      <Route path="/seller/my-products" element={<Placeholder title="My Products" />} />
      <Route path="/seller/orders" element={<Placeholder title="Manage Orders" />} />
      <Route path="/seller/earnings" element={<Placeholder title="Earnings" />} />

      {/* Rental */}
      <Route path="/rentals" element={<RentalProducts />} />
      <Route path="/rentals/:id" element={<Placeholder title="Rental Details" />} />
      <Route path="/rentals/request/:id" element={<Placeholder title="Rental Request" />} />
      <Route path="/rentals/history" element={<Placeholder title="Rental History" />} />

      {/* Customization */}
      <Route path="/customize/:productId" element={<Placeholder title="Request Customization" />} />
      <Route path="/customization-requests" element={<Placeholder title="Customization Requests" />} />
      <Route path="/customization-requests/:id" element={<Placeholder title="Request Details" />} />
    </Routes>
  );
}