
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("online");

  const subtotal = Number(totalPrice) || 0;
  const deliveryFee = cartItems.length > 0 ? 40 : 0;
  const grandTotal = subtotal + deliveryFee;

  const totalItems = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    navigate("/payment", {
      state: {
        deliveryDetails: formData,
        paymentMethod,
        totalAmount: grandTotal,
      },
    });
  };

  // EMPTY CART
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen w-full bg-gray-50 px-4 md:px-8 py-16">
        <div className="w-full bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-14 text-center">

          <div className="w-28 h-28 rounded-full bg-orange-50 flex items-center justify-center mx-auto text-6xl">
            🛒
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-7">
            Your Cart is Empty!
          </h1>

          <p className="text-gray-500 mt-3">
            Add delicious food to your cart before checkout.
          </p>

          <Link
            to="/restaurants"
            className="inline-block mt-8 bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition"
          >
            Explore Restaurants →
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="px-4 md:px-8 pt-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 text-white p-8 md:p-12">

          <div className="absolute -right-16 -top-20 w-72 h-72 bg-white/10 rounded-full" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-7">

            <div>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-bold">
                🛍️ QUICKBITE CHECKOUT
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold mt-6">
                Almost There!
              </h1>

              <p className="text-orange-50 text-lg mt-3">
                Complete your delivery details and enjoy your favourite food.
              </p>
            </div>

            <div className="bg-white/15 rounded-2xl p-6 text-center min-w-36">
              <div className="text-5xl">🍽️</div>
              <h3 className="text-3xl font-extrabold mt-2">
                {totalItems}
              </h3>
              <p className="text-orange-100 text-sm">
                Items in Order
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CHECKOUT STEPS */}
      <section className="px-4 md:px-8 pt-10">
        <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-7">

          <div className="grid grid-cols-3 gap-3 text-center">

            <div>
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto font-bold">
                ✓
              </div>
              <p className="text-sm font-semibold mt-2 text-gray-600">
                Cart
              </p>
            </div>

            <div>
              <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto font-bold">
                2
              </div>
              <p className="text-sm font-bold mt-2 text-orange-600">
                Delivery
              </p>
            </div>

            <div>
              <div className="w-10 h-10 bg-gray-100 text-gray-500 rounded-full flex items-center justify-center mx-auto font-bold">
                3
              </div>
              <p className="text-sm font-semibold mt-2 text-gray-500">
                Payment
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* MAIN CHECKOUT */}
      <section className="w-full px-4 md:px-8 py-10">

        <div className="flex flex-col lg:flex-row items-start gap-8">

          {/* LEFT: DELIVERY FORM */}
          <div className="flex-1 min-w-0 w-full">

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-9"
            >

              {/* DELIVERY DETAILS */}
              <div className="mb-8">

                <div className="flex items-center gap-4 mb-7">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
                    📍
                  </div>

                  <div>
                    <h2 className="text-2xl font-extrabold text-gray-900">
                      Delivery Details
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Where should we deliver your food?
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">

                  {/* NAME */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                    />
                  </div>

                  {/* PHONE */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Mobile Number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                    />
                  </div>

                  {/* ADDRESS */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Complete Delivery Address *
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House number, street, area and landmark"
                      rows={4}
                      autoComplete="street-address"
                      required
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition resize-none"
                    />
                  </div>

                  {/* CITY */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      City *
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter your city"
                      autoComplete="address-level2"
                      required
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                    />
                  </div>

                  {/* PINCODE */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      PIN Code *
                    </label>

                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="6-digit PIN code"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      inputMode="numeric"
                      autoComplete="postal-code"
                      required
                      className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                    />
                  </div>

                </div>
              </div>

              {/* PAYMENT METHOD */}
              <div className="border-t border-gray-100 pt-8">

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-2xl">
                    💳
                  </div>

                  <div>
                    <h2 className="text-2xl font-extrabold text-gray-900">
                      Payment Method
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Select how you want to pay.
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">

                  {/* ONLINE PAYMENT */}
                  <label
                    className={`flex items-start gap-4 p-5 border-2 rounded-2xl cursor-pointer transition ${
                      paymentMethod === "online"
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-200 hover:border-orange-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={paymentMethod === "online"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 accent-orange-500"
                    />

                    <div>
                      <div className="text-2xl">💳</div>

                      <h3 className="font-bold text-gray-900 mt-2">
                        Online Payment
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Continue to the payment page.
                      </p>

                      <span className="inline-block text-xs font-bold text-orange-600 mt-3">
                        UPI / Card / Online
                      </span>
                    </div>
                  </label>

                  {/* CASH ON DELIVERY */}
                  <label
                    className={`flex items-start gap-4 p-5 border-2 rounded-2xl cursor-pointer transition ${
                      paymentMethod === "cod"
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-200 hover:border-orange-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 accent-orange-500"
                    />

                    <div>
                      <div className="text-2xl">💵</div>

                      <h3 className="font-bold text-gray-900 mt-2">
                        Cash on Delivery
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Pay when your food arrives.
                      </p>

                      <span className="inline-block text-xs font-bold text-green-600 mt-3">
                        Pay at your doorstep
                      </span>
                    </div>
                  </label>

                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full mt-9 bg-orange-500 text-white py-4 rounded-xl font-extrabold text-lg hover:bg-orange-600 active:scale-[0.99] transition shadow-md"
              >
                {paymentMethod === "online"
                  ? "Continue to Payment →"
                  : "Continue to Place Order →"}
              </button>

              <p className="text-center text-gray-400 text-xs mt-4">
                🔒 Your delivery details are used for this order.
              </p>

            </form>
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <aside className="w-full lg:w-[390px] shrink-0">

            <div className="bg-white rounded-3xl border border-gray-100 shadow-md p-6 md:p-7 lg:sticky lg:top-24">

              <div className="flex items-center gap-3 mb-7">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
                  🧾
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900">
                    Your Order
                  </h2>

                  <p className="text-gray-500 text-sm">
                    {totalItems} items in your cart
                  </p>
                </div>
              </div>

              {/* ITEMS */}
              <div className="space-y-5 max-h-80 overflow-y-auto pr-1">

                {cartItems.map((item, index) => (
                  <div
                    key={item.id ?? index}
                    className="flex items-center gap-3"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover bg-gray-100"
                    />

                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 truncate">
                        {item.name}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-bold text-gray-900">
                      ₹{Number(item.price) * Number(item.quantity || 1)}
                    </p>

                  </div>
                ))}

              </div>

              {/* PRICE DETAILS */}
              <div className="border-t border-dashed border-gray-300 mt-7 pt-6 space-y-4">

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">
                    ₹{subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-gray-900">
                    ₹{deliveryFee.toFixed(2)}
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-5 flex justify-between gap-3">
                  <span className="text-lg font-extrabold text-gray-900">
                    Grand Total
                  </span>

                  <span className="text-2xl font-extrabold text-orange-500">
                    ₹{grandTotal.toFixed(2)}
                  </span>
                </div>

              </div>

              {/* DELIVERY NOTE */}
              <div className="mt-7 p-4 bg-green-50 rounded-2xl">
                <p className="text-green-700 font-bold text-sm">
                  🚀 Delivery Information
                </p>

                <p className="text-green-700/80 text-xs mt-2 leading-5">
                  Your order details will be passed to the next payment step.
                </p>
              </div>

              <Link
                to="/cart"
                className="block text-center mt-6 text-orange-600 font-bold hover:text-orange-700"
              >
                ← Back to Cart
              </Link>

            </div>
          </aside>

        </div>
      </section>

    </main>
  );
}

export default Checkout;
