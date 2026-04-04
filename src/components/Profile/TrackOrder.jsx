export default function TrackOrder() {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Track Your Order</h2>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter order number"
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
        <button className="bg-gray-900 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-gray-700 transition-colors">
          Track Order
        </button>
      </div>
    </div>
  );
}


