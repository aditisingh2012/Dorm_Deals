function RentalCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border border-gray-200">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-blue-600 font-medium">
          {product.category}
        </span>

        <span
          className={`text-sm font-medium ${
            product.available ? "text-green-600" : "text-red-600"
          }`}
        >
          {product.available ? "Available" : "Not Available"}
        </span>
      </div>

      <h2 className="text-xl font-bold text-gray-800 mb-2">
        {product.name}
      </h2>

      <p className="text-gray-600 text-sm mb-4">
        {product.description}
      </p>

      <div className="space-y-2 text-sm text-gray-700">
        <p>
          <strong>Rent:</strong> ₹{product.pricePerDay} / day
        </p>

        <p>
          <strong>Security Deposit:</strong> ₹{product.securityDeposit}
        </p>

        <p>
          <strong>Owner:</strong> {product.owner}
        </p>

        <p>
          <strong>Location:</strong> {product.location}
        </p>
      </div>

      <button
        disabled={!product.available}
        className="w-full mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
      >
        View Details
      </button>
    </div>
  );
}

export default RentalCard;
