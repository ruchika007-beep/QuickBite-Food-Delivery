
import { useState } from "react";
import { Link } from "react-router-dom";

function formatPrice(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

function Orders() {
  const [orders] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("quickbite-orders") || "[]"
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const totalOrdersAmount = orders.reduce(
    (sum, order) =>
      sum + Number(
        order.total ??
        order.grandTotal ??
        order.totalAmount ??
        0
      ),
    0
  );

  return (
    <main className="w-full min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="w-full px-4 md:px-8 pt-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-orange-500 to-red-500 text-white p-8 md:p-12">

          <div className="absolute -right-16 -top-20 w-72 h-72 bg-white/10 rounded-full" />
          <div className="absolute -right-5 -bottom-32 w-64 h-64 bg-white/10 rounded-full" />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">

            <div>
              <span className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-bold">
                📦 QUICKBITE ORDERS
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold mt-6 leading-tight">
                Your Orders,
                <br />
                Your Happiness!
              </h1>

              <p className="text-orange-50 text-lg mt-4 max-w-xl">
                All your delicious food orders in one place.
                Check your order details and payment information.
              </p>

              <Link
                to="/restaurants"
                className="inline-block mt-8 bg-white text-orange-600 px-8 py-4 rounded-full font-extrabold shadow-lg hover:bg-orange-50 transition"
              >
                Order More Food →
              </Link>
            </div>

            <div className="relative w-52 h-52 md:w-64 md:h-64 bg-white/15 rounded-full flex items-center justify-center shrink-0">
              <span className="text-8xl md:text-9xl">
                🛵
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ORDER SUMMARY STATS */}
      <section className="w-full px-4 md:px-8 pt-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-5">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl">
              📦
            </div>

            <div>
              <p className="text-gray-500 font-medium">
                Total Orders
              </p>

              <h2 className="text-3xl font-extrabold text-gray-900 mt-1">
                {orders.length}
              </h2>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-5">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl">
              💰
            </div>

            <div>
              <p className="text-gray-500 font-medium">
                Total Order Value
              </p>

              <h2 className="text-3xl font-extrabold text-gray-900 mt-1">
                {formatPrice(totalOrdersAmount)}
              </h2>
            </div>
          </div>

        </div>
      </section>

      {/* MY ORDERS */}
      <section className="w-full px-4 md:px-8 py-12">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">

          <div>
            <p className="text-orange-500 font-bold tracking-widest text-sm">
              ORDER HISTORY
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
              My Orders
            </h2>

            <p className="text-gray-500 mt-2">
              Your recent food orders and their details.
            </p>
          </div>

          <Link
            to="/restaurants"
            className="text-orange-500 font-bold hover:text-orange-600"
          >
            + Order More
          </Link>

        </div>

        {/* EMPTY ORDERS */}
        {orders.length === 0 ? (

          <div className="w-full bg-white rounded-3xl border border-gray-100 shadow-sm p-8 md:p-16 text-center">

            <div className="w-32 h-32 bg-orange-50 rounded-full mx-auto flex items-center justify-center text-7xl">
              🛍️
            </div>

            <p className="text-orange-500 font-bold text-sm tracking-widest mt-7">
              YOUR FOOD JOURNEY STARTS HERE
            </p>

            <h2 className="text-3xl font-extrabold text-gray-900 mt-3">
              No Orders Yet!
            </h2>

            <p className="text-gray-500 mt-3 max-w-lg mx-auto leading-7">
              You haven't placed any orders yet. Explore our
              restaurants and enjoy delicious food delivered
              to your doorstep.
            </p>

            <Link
              to="/restaurants"
              className="inline-block mt-8 bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition"
            >
              Explore Restaurants →
            </Link>

          </div>

        ) : (

          /* FULL WIDTH ORDER CARDS */
          <div className="w-full space-y-7">

            {orders.map((order, index) => {

              const items = Array.isArray(order.items)
                ? order.items
                : Array.isArray(order.cartItems)
                  ? order.cartItems
                  : [];

              const subtotal = Number(
                order.subtotal ??
                order.totalPrice ??
                items.reduce(
                  (sum, item) =>
                    sum +
                    Number(item.price || 0) *
                    Number(item.quantity || 1),
                  0
                )
              ) || 0;

              const deliveryFee = Number(order.deliveryFee ?? 0);

              const grandTotal = Number(
                order.total ??
                order.grandTotal ??
                order.totalAmount ??
                subtotal + deliveryFee
              ) || 0;

              const orderId =
                order.orderId || order.id || `ORDER-${index + 1}`;

              const customer =
                order.customer || order.deliveryDetails || {};

              const paymentMethod =
                order.paymentMethod || "Not specified";

              const status = order.status || "Order Placed";

              return (
                <div
                  key={orderId}
                  className="w-full bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg transition"
                >

                  {/* ORDER HEADER */}
                  <div className="p-5 md:p-7 border-b border-gray-100 bg-gradient-to-r from-orange-50 to-white">

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

                      <div>
                        <p className="text-gray-500 text-sm font-medium">
                          ORDER ID
                        </p>

                        <h3 className="text-lg md:text-xl font-extrabold text-gray-900 mt-1 break-all">
                          {orderId}
                        </h3>

                        <p className="text-gray-500 text-sm mt-2">
                          📅 {order.date || order.createdAt || order.orderDate || "Date not available"}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">

                        <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold">
                          <span className="w-2 h-2 bg-green-500 rounded-full" />
                          {status}
                        </span>

                        <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold">
                          {paymentMethod}
                        </span>

                      </div>

                    </div>
                  </div>

                  {/* ORDER BODY */}
                  <div className="p-5 md:p-7">

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                      {/* FOOD ITEMS */}
                      <div className="lg:col-span-2">

                        <h4 className="text-lg font-extrabold text-gray-900 mb-5">
                          Your Food Items
                        </h4>

                        {items.length > 0 ? (

                          <div className="space-y-5">

                            {items.map((item, itemIndex) => (

                              <div
                                key={item.id ?? itemIndex}
                                className="flex flex-col sm:flex-row sm:items-center gap-4 p-3 bg-gray-50 rounded-2xl"
                              >

                                <div className="w-full sm:w-24 h-36 sm:h-24 rounded-xl overflow-hidden bg-orange-50 shrink-0 flex items-center justify-center">

                                  {item.image ? (
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <span className="text-4xl">🍽️</span>
                                  )}

                                </div>

                                <div className="flex-1">
                                  <h5 className="font-bold text-gray-900 text-lg">
                                    {item.name || "Food Item"}
                                  </h5>

                                  <p className="text-gray-500 text-sm mt-1">
                                    Quantity: {item.quantity || 1}
                                  </p>

                                  <p className="text-orange-600 font-semibold mt-2">
                                    {formatPrice(item.price)}
                                  </p>
                                </div>

                                <div className="sm:text-right">
                                  <p className="text-xs text-gray-500">
                                    Item Total
                                  </p>

                                  <p className="text-lg font-extrabold text-gray-900 mt-1">
                                    {formatPrice(
                                      Number(item.price || 0) *
                                      Number(item.quantity || 1)
                                    )}
                                  </p>
                                </div>

                              </div>

                            ))}

                          </div>

                        ) : (
                          <p className="text-gray-500">
                            Food item details are not available.
                          </p>
                        )}

                      </div>

                      {/* ORDER DETAILS */}
                      <div className="space-y-6">

                        {/* PRICE SUMMARY */}
                        <div className="bg-orange-50 rounded-2xl p-5">

                          <h4 className="font-extrabold text-gray-900 text-lg mb-5">
                            Payment Summary
                          </h4>

                          <div className="space-y-4">

                            <div className="flex justify-between text-gray-600 gap-3">
                              <span>Subtotal</span>
                              <span className="font-semibold text-gray-900">
                                {formatPrice(subtotal)}
                              </span>
                            </div>

                            <div className="flex justify-between text-gray-600 gap-3">
                              <span>Delivery Fee</span>
                              <span className="font-semibold text-gray-900">
                                {formatPrice(deliveryFee)}
                              </span>
                            </div>

                            <div className="border-t border-orange-200 pt-4 flex justify-between gap-3">
                              <span className="font-extrabold text-gray-900">
                                Grand Total
                              </span>

                              <span className="text-xl font-extrabold text-orange-600">
                                {formatPrice(grandTotal)}
                              </span>
                            </div>

                          </div>
                        </div>

                        {/* CUSTOMER DETAILS */}
                        <div className="border border-gray-100 rounded-2xl p-5">

                          <h4 className="font-extrabold text-gray-900 mb-4">
                            📍 Delivery Details
                          </h4>

                          <div className="space-y-2 text-sm text-gray-600">

                            {customer.name && (
                              <p className="font-bold text-gray-900">
                                {customer.name}
                              </p>
                            )}

                            {customer.phone && (
                              <p>📞 {customer.phone}</p>
                            )}

                            {customer.address && (
                              <p>🏠 {customer.address}</p>
                            )}

                            {(customer.city || customer.pincode) && (
                              <p>
                                {customer.city || ""}
                                {customer.pincode
                                  ? ` - ${customer.pincode}`
                                  : ""}
                              </p>
                            )}

                            {!customer.name &&
                              !customer.phone &&
                              !customer.address && (
                                <p>Delivery details not available.</p>
                              )}

                          </div>
                        </div>

                      </div>
                    </div>

                    {/* ORDER FOOTER */}
                    <div className="border-t border-gray-100 mt-7 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

                      <p className="text-sm text-gray-500">
                        ❤️ Thank you for ordering with QuickBite!
                      </p>

                      <Link
                        to="/restaurants"
                        className="inline-flex items-center justify-center bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition"
                      >
                        Order Again →
                      </Link>

                    </div>

                  </div>
                </div>
              );
            })}

          </div>

        )}

      </section>

      {/* BOTTOM BANNER */}
      <section className="w-full px-4 md:px-8 pb-14">

        <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center text-white">

          <div className="text-5xl">
            🍕 🍔 🍰
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold mt-5">
            Ready for Your Next Delicious Meal?
          </h2>

          <p className="text-gray-300 mt-3">
            Discover more delicious food with QuickBite.
          </p>

          <Link
            to="/restaurants"
            className="inline-block mt-7 bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition"
          >
            Explore Restaurants →
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Orders;
