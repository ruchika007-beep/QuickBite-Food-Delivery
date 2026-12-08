
import {
  FaMinus,
  FaPlus,
  FaTrash,
  FaShoppingBag,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  const deliveryFee = cartItems.length > 0 ? 40 : 0;
  const subtotal = Number(totalPrice) || 0;
  const grandTotal = subtotal + deliveryFee;

  const totalItems = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  // EMPTY CART
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen w-full bg-gray-50">

        {/* Hero */}
        <section className="px-4 md:px-8 pt-8">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-white">

            <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-bold">
              🛒 QUICKBITE CART
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold mt-6">
              Your Shopping Cart
            </h1>

            <p className="text-orange-50 mt-3 text-lg">
              Your favourite food is just a few clicks away.
            </p>

          </div>
        </section>

        {/* Empty State */}
        <section className="px-4 md:px-8 py-16">

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-14 text-center">

            <div className="w-32 h-32 bg-orange-50 rounded-full mx-auto flex items-center justify-center">
              <FaShoppingBag className="text-6xl text-orange-500" />
            </div>

            <p className="text-orange-500 font-bold tracking-widest text-sm mt-7">
              YOUR CART IS WAITING
            </p>

            <h2 className="text-3xl font-extrabold text-gray-900 mt-3">
              Your Cart is Empty!
            </h2>

            <p className="text-gray-500 mt-3 max-w-lg mx-auto">
              Looks like you haven't added anything to your cart yet.
              Explore our restaurants and discover something delicious.
            </p>

            <Link
              to="/restaurants"
              className="inline-flex items-center justify-center gap-2 mt-8 bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition shadow-lg"
            >
              Explore Restaurants →
            </Link>

          </div>
        </section>

        {/* Bottom Banner */}
        <section className="px-4 md:px-8 pb-12">

          <div className="bg-gray-900 rounded-3xl p-8 text-center text-white">
            <div className="text-5xl">🍕 🍔 🍟</div>

            <h2 className="text-2xl font-bold mt-5">
              Delicious Food is Waiting!
            </h2>

            <p className="text-gray-300 mt-2">
              Order your favourite meal with QuickBite.
            </p>
          </div>

        </section>
      </main>
    );
  }

  // MAIN CART
  return (
    <main className="min-h-screen w-full bg-gray-50">

      {/* HERO SECTION */}
      <section className="px-4 md:px-8 pt-8">

        <div className="relative overflow-hidden bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-white">

          <div className="absolute -right-16 -top-20 w-72 h-72 bg-white/10 rounded-full" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-7">

            <div>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-bold">
                🛒 QUICKBITE CART
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold mt-6">
                Your Shopping Cart
              </h1>

              <p className="text-orange-50 mt-3 text-lg">
                Review your delicious choices before checkout.
              </p>

            </div>

            <div className="bg-white/15 rounded-2xl p-6 min-w-36 text-center">
              <div className="text-4xl">🍽️</div>

              <h3 className="text-3xl font-extrabold mt-2">
                {totalItems}
              </h3>

              <p className="text-orange-100 text-sm">
                Items in Cart
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CART CONTENT */}
      <section className="w-full px-4 md:px-8 py-12">

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* LEFT SIDE - CART ITEMS */}
          <div className="w-full flex-1 min-w-0">

            <div className="flex items-center justify-between mb-7">

              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                  Cart Items
                </h2>

                <p className="text-gray-500 mt-2">
                  {cartItems.length} different food items
                </p>
              </div>

              <Link
                to="/restaurants"
                className="text-orange-500 font-bold hover:text-orange-600"
              >
                + Add More
              </Link>

            </div>

            <div className="space-y-5">

              {cartItems.map((item, index) => (
                <div
                  key={item.id ?? index}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition p-4 md:p-6"
                >

                  <div className="flex flex-col sm:flex-row gap-5">

                    {/* Food Image */}
                    <div className="w-full sm:w-36 h-44 sm:h-36 shrink-0 overflow-hidden rounded-2xl bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Food Details */}
                    <div className="flex-1 min-w-0">

                      <div className="flex justify-between items-start gap-3">

                        <div>
                          <h3 className="text-xl font-bold text-gray-900">
                            {item.name}
                          </h3>

                          {item.restaurantName && (
                            <p className="text-xs text-orange-500 font-semibold mt-1">
                              {item.restaurantName}
                            </p>
                          )}

                          <p className="text-gray-500 text-sm mt-2">
                            {item.description || "Delicious food from QuickBite."}
                          </p>

                          <p className="text-orange-600 text-xl font-extrabold mt-3">
                            ₹{Number(item.price)}
                          </p>
                        </div>

                        {/* Remove Button */}
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="w-10 h-10 shrink-0 rounded-xl bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition"
                          aria-label={`Remove ${item.name}`}
                        >
                          <FaTrash />
                        </button>

                      </div>

                      {/* Quantity and Total */}
                      <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

                        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full overflow-hidden">

                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.id)}
                            className="w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-orange-100 hover:text-orange-600 transition"
                            aria-label="Decrease quantity"
                          >
                            <FaMinus className="text-xs" />
                          </button>

                          <span className="w-10 text-center font-bold text-gray-900">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.id)}
                            className="w-10 h-10 flex items-center justify-center text-gray-700 hover:bg-orange-100 hover:text-orange-600 transition"
                            aria-label="Increase quantity"
                          >
                            <FaPlus className="text-xs" />
                          </button>

                        </div>

                        <div className="text-right">
                          <p className="text-xs text-gray-500">
                            Item Total
                          </p>

                          <p className="text-xl font-extrabold text-gray-900">
                            ₹{Number(item.price) * Number(item.quantity || 1)}
                          </p>
                        </div>

                      </div>

                    </div>
                  </div>
                </div>
              ))}

            </div>

            {/* Continue Shopping */}
            <Link
              to="/restaurants"
              className="inline-flex items-center gap-2 mt-8 text-orange-600 font-bold hover:text-orange-700"
            >
              ← Continue Shopping
            </Link>

          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <aside className="w-full lg:w-[380px] shrink-0">

            <div className="bg-white rounded-3xl border border-gray-100 shadow-md p-6 md:p-7 lg:sticky lg:top-24">

              <div className="flex items-center gap-3 mb-7">

                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
                  🧾
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900">
                    Order Summary
                  </h2>

                  <p className="text-gray-500 text-sm">
                    Your order details
                  </p>
                </div>

              </div>

              {/* Summary Details */}
              <div className="space-y-5">

                <div className="flex justify-between items-center text-gray-600">
                  <span>Food Subtotal</span>
                  <span className="font-semibold text-gray-900">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-gray-900">
                    ₹{deliveryFee.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between items-center text-green-600">
                  <span>Delivery Status</span>
                  <span className="font-semibold">
                    Included
                  </span>
                </div>

              </div>

              {/* Total */}
              <div className="border-t border-dashed border-gray-300 mt-7 pt-6">

                <div className="flex justify-between items-center">

                  <span className="text-xl font-extrabold text-gray-900">
                    Grand Total
                  </span>

                  <span className="text-2xl font-extrabold text-orange-500">
                    ₹{grandTotal.toFixed(2)}
                  </span>

                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Inclusive of the delivery fee.
                </p>

              </div>

              {/* Checkout */}
              <Link
                to="/checkout"
                className="flex items-center justify-center gap-2 w-full mt-8 bg-orange-500 text-white py-4 rounded-xl font-extrabold hover:bg-orange-600 active:scale-95 transition shadow-md"
              >
                Proceed to Checkout →
              </Link>

              <div className="flex items-center justify-center gap-2 mt-5 text-gray-500 text-sm">
                <span>🔒</span>
                <span>Secure Checkout</span>
              </div>

              <div className="mt-7 p-4 rounded-2xl bg-orange-50 text-center">

                <div className="text-3xl">🎁</div>

                <h3 className="font-bold text-gray-900 mt-2">
                  Special Offers!
                </h3>

                <p className="text-gray-500 text-xs mt-1">
                  Check our latest deals before placing your order.
                </p>

                <Link
                  to="/offers"
                  className="inline-block text-orange-600 font-bold text-sm mt-3 hover:underline"
                >
                  Explore Offers →
                </Link>

              </div>

            </div>

          </aside>

        </div>
      </section>

    </main>
  );
}

export default Cart;
