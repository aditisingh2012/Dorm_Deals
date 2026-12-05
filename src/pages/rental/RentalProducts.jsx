import { Link } from "react-router-dom";
import { rentalProducts } from "../../data/rentalProducts";
import RentalCard from "../../components/rental/RentalCard";


function RentalProducts() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">

        <Link
            to="/"
            className="inline-block mb-6 bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
        >
            ← Back to Home
        </Link>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Rent Items
        </h1>

        <p className="text-gray-600 mb-8">
          Find useful items available for rent in your college community.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rentalProducts.map((product) => (
            <RentalCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default RentalProducts;