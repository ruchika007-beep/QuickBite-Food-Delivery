
import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();

  const order = location.state?.order || (() => {
    try {
      return JSON.parse(
        localStorage.getItem("quickbite-last-order") || "null"
      );
    } catch {
      return null;
    }
  })();

  if (!order) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow p-10 text-center max-w-lg">
          <div className="text-6xl">📦</div>
          <h1 className="text-3xl font-extrabold mt-5">
            No Order Found
          </h1>
          <Link to="/orders" className="inline-block mt-6 bg-orange-500 text-white px-7 py-3 rounded-full font-bold">
            View My Orders
          </Link>
        </div>
      </main>
    );
  }

  const items = order.items || [];
  const customer = order.customer || order.deliveryDetails || {};

  return (
    <main className="min-h-screen w-full bg-gray-50 px-4 md:px-8 py-12">

      <div className="max-w-4xl mx-auto">

        {/* SUCCESS HEADER */}
        <div className="bg-white rounded-3xl shadow-sm p-8 md:p-12 text-center">

          <div className="w-28 h-28 bg-green-100 rounded-full mx-auto flex items-center justify-center text-6xl">
            ✅
          </div>

          <p className="text-green-600 font-bold tracking-widest mt-7">
            ORDER CONFIRMED
          </p>

          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-3">
            Thank You for Ordering!
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Your delicious food journey has started.
          </p>

          <div className="inline-block bg-orange-50 rounded-2xl px-6 py-4 mt-7">
            <p className="text-gray-500 text-sm">Your Order ID</p>
            <p className="text-orange-600 font-extrabold text-xl mt-1 break-all">
              {order.orderId || order.id}
            </p>
          </div>

          <div className="mt-6">
            <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-bold text-sm">
              {order.status || "Order Placed"}
            </span>
          </div>

        </div>

        {/* ORDER DETAILS */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="bg-white rounded-3xl shadow-sm p-6">
            <h2 className="text-xl font-extrabold mb-5">
              🍽️ Ordered Food
            </h2>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id || index} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <p className="font-bold text-gray-900">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity || 1}
                    </p>
                  </div>

                  <p className="font-bold">
                    ₹{Number(item.price) * Number(item.quantity || 1)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm p-6">
            <h2 className="text-xl font-extrabold mb-5">
              📍 Delivery Details
            </h2>

            <div className="space-y-3 text-gray-600 text-sm">
              <p className="font-bold text-gray-900">
                {customer.name}
              </p>
              <p>📞 {customer.phone}</p>
              <p>🏠 {customer.address}</p>
              <p>
                {customer.city} - {customer.pincode}
              </p>
            </div>

            <div className="border-t mt-6 pt-5 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Delivery Fee</span>
                <span>₹{order.deliveryFee}</span>
              </div>

              <div className="border-t pt-4 flex justify-between font-extrabold text-lg">
                <span>Total Paid / Due</span>
                <span className="text-orange-500">
                  ₹{order.total}
                </span>
              </div>
            </div>

            <div className="bg-orange-50 rounded-xl p-4 mt-5">
              <p className="font-bold text-gray-900">
                💵 Payment Method
              </p>
              <p className="text-gray-600 text-sm mt-1">
                {order.paymentMethod}
              </p>
            </div>
          </div>

        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link
            to="/orders"
            className="flex-1 text-center bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition"
          >
            View My Orders →
          </Link>

          <Link
            to="/restaurants"
            className="flex-1 text-center bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition"
          >
            Continue Shopping
          </Link>
        </div>

      </div>
    </main>
  );
}

export default OrderSuccess;
