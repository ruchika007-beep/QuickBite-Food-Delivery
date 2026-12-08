
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Payment() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const checkoutData = location.state || {};
  const deliveryDetails = checkoutData.deliveryDetails || null;

  const [paymentMethod, setPaymentMethod] = useState(
    checkoutData.paymentMethod || "online"
  );

  const subtotal = Number(totalPrice) || 0;
  const deliveryFee = cartItems.length > 0 ? 40 : 0;

  const grandTotal = Number(
    checkoutData.totalAmount ?? subtotal + deliveryFee
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  const hasDeliveryDetails =
    deliveryDetails &&
    ["name", "phone", "address", "city", "pincode"].every(
      (key) => String(deliveryDetails[key] || "").trim() !== ""
    );

  // HANDLE PAYMENT
  const handlePayment = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/restaurants");
      return;
    }

    if (!hasDeliveryDetails) {
      alert("Please complete your delivery details first.");
      navigate("/checkout");
      return;
    }

    // ONLINE PAYMENT
    if (paymentMethod === "online") {
      alert(
        "Online payment gateway is not connected yet. Please select Cash on Delivery for now."
      );
      return;
    }

    // CASH ON DELIVERY
    const orderId = `QB-${Date.now()}`;

    const newOrder = {
      id: orderId,
      orderId: orderId,
      date: new Date().toLocaleString("en-IN"),
      status: "Order Placed",
      paymentMethod: "Cash on Delivery",
      customer: { ...deliveryDetails },
      deliveryDetails: { ...deliveryDetails },
      items: cartItems.map((item) => ({ ...item })),
      subtotal: subtotal,
      deliveryFee: deliveryFee,
      total: grandTotal,
    };

    // SAVE ORDER IN LOCAL STORAGE
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("quickbite-orders") || "[]"
      );

      const orders = Array.isArray(savedOrders)
        ? savedOrders
        : [];

      localStorage.setItem(
        "quickbite-orders",
        JSON.stringify([newOrder, ...orders])
      );
    } catch (error) {
      alert("Unable to save your order. Please try again.");
      return;
    }

    // CLEAR CART AFTER SUCCESSFUL SAVE
    clearCart();

    alert(
      `Order placed successfully! 🎉\nYour Order ID: ${orderId}\nPayment: Cash on Delivery`
    );

    // GO TO ORDER HISTORY
    navigate("/orders", {
      state: {
        orderPlaced: true,
        orderId: orderId,
      },
    });
  };

  // EMPTY CART
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen w-full bg-gray-50 flex items-center justify-center px-4 py-16">

        <div className="bg-white rounded-3xl shadow-sm p-10 text-center max-w-xl w-full">

          <div className="w-28 h-28 rounded-full bg-orange-50 flex items-center justify-center mx-auto text-6xl">
            🛍️
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900 mt-7">
            No Order Found
          </h1>

          <p className="text-gray-500 mt-3">
            Add some delicious food before making a payment.
          </p>

          <Link
            to="/restaurants"
            className="inline-block mt-7 bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition"
          >
            Browse Restaurants →
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="w-full min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="px-4 md:px-8 pt-8">

        <div className="relative overflow-hidden bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-white">

          <div className="absolute -right-16 -top-20 w-72 h-72 bg-white/10 rounded-full" />

          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">

            <div>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-bold">
                💳 QUICKBITE PAYMENT
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold mt-6">
                Secure Checkout
              </h1>

              <p className="text-orange-50 text-lg mt-3">
                One more step towards your delicious food!
              </p>
            </div>

            <div className="bg-white/15 rounded-2xl p-6 text-center min-w-40">
              <div className="text-5xl">🛒</div>

              <h2 className="text-3xl font-extrabold mt-2">
                {totalItems}
              </h2>

              <p className="text-orange-100 text-sm">
                Items in Your Order
              </p>
            </div>

          </div>
        </div>

      </section>

      {/* PAYMENT PROGRESS */}
      <section className="px-4 md:px-8 pt-10">

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7">

          <div className="grid grid-cols-3 gap-3 text-center">

            <div>
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto font-bold">
                ✓
              </div>

              <p className="text-sm font-semibold text-gray-500 mt-2">
                Cart
              </p>
            </div>

            <div>
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto font-bold">
                ✓
              </div>

              <p className="text-sm font-semibold text-gray-500 mt-2">
                Delivery
              </p>
            </div>

            <div>
              <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto font-bold">
                3
              </div>

              <p className="text-sm font-bold text-orange-600 mt-2">
                Payment
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* PAYMENT CONTENT */}
      <section className="w-full px-4 md:px-8 py-10">

        <div className="flex flex-col lg:flex-row items-start gap-8">

          {/* LEFT SIDE */}
          <div className="flex-1 min-w-0 w-full">

            {/* PAYMENT METHODS */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-9">

              <div className="flex items-center gap-4 mb-8">

                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-3xl">
                  💳
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900">
                    Select Payment Method
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    Choose your preferred payment option.
                  </p>
                </div>

              </div>

              {/* ONLINE PAYMENT */}
              <label
                className={`flex items-start gap-4 p-5 md:p-6 border-2 rounded-2xl cursor-pointer transition ${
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

                <div className="flex-1">

                  <div className="flex justify-between gap-3">

                    <div>
                      <div className="text-3xl">💳</div>

                      <h3 className="text-lg font-bold text-gray-900 mt-3">
                        Online Payment
                      </h3>

                      <p className="text-gray-500 text-sm mt-2">
                        UPI, Debit Card, Credit Card and Net Banking.
                      </p>
                    </div>

                    <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full h-fit font-bold">
                      ONLINE
                    </span>

                  </div>

                  <p className="text-xs text-orange-600 font-semibold mt-4">
                    Payment gateway integration is coming soon.
                  </p>

                </div>

              </label>

              {/* CASH ON DELIVERY */}
              <label
                className={`flex items-start gap-4 p-5 md:p-6 border-2 rounded-2xl cursor-pointer transition mt-5 ${
                  paymentMethod === "cod"
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200 hover:border-green-200"
                }`}
              >

                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mt-1 accent-green-600"
                />

                <div className="flex-1">

                  <div className="flex justify-between gap-3">

                    <div>
                      <div className="text-3xl">💵</div>

                      <h3 className="text-lg font-bold text-gray-900 mt-3">
                        Cash on Delivery
                      </h3>

                      <p className="text-gray-500 text-sm mt-2">
                        Pay when your food arrives at your doorstep.
                      </p>
                    </div>

                    <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full h-fit font-bold">
                      AVAILABLE
                    </span>

                  </div>

                  <p className="text-xs text-green-700 font-semibold mt-4">
                    Place your order and pay after delivery.
                  </p>

                </div>

              </label>

              {/* DELIVERY INFORMATION */}
              <div className="mt-8 p-5 bg-orange-50 rounded-2xl">

                <h3 className="font-bold text-gray-900">
                  📍 Delivery Information
                </h3>

                {hasDeliveryDetails ? (
                  <div className="mt-3 text-sm text-gray-600 space-y-1">

                    <p className="font-bold text-gray-900">
                      {deliveryDetails.name}
                    </p>

                    <p>{deliveryDetails.phone}</p>

                    <p>{deliveryDetails.address}</p>

                    <p>
                      {deliveryDetails.city} - {deliveryDetails.pincode}
                    </p>

                  </div>
                ) : (
                  <div className="mt-3">
                    <p className="text-sm text-gray-600">
                      Delivery details are missing. Please complete checkout first.
                    </p>

                    <Link
                      to="/checkout"
                      className="inline-block mt-3 text-orange-600 font-bold text-sm"
                    >
                      Complete Delivery Details →
                    </Link>
                  </div>
                )}

              </div>

              {/* PAYMENT BUTTON */}
              <button
                type="button"
                onClick={handlePayment}
                disabled={!hasDeliveryDetails}
                className="w-full mt-8 bg-orange-500 text-white py-4 rounded-xl font-extrabold text-lg hover:bg-orange-600 active:scale-[0.99] transition shadow-md disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {paymentMethod === "cod"
                  ? "Confirm Cash on Delivery →"
                  : "Proceed to Pay →"}
              </button>

              <Link
                to="/checkout"
                className="block text-center mt-5 text-gray-500 font-semibold hover:text-orange-500"
              >
                ← Back to Checkout
              </Link>

            </div>

          </div>

          {/* RIGHT SIDE: ORDER SUMMARY */}
          <aside className="w-full lg:w-[390px] shrink-0">

            <div className="bg-white rounded-3xl border border-gray-100 shadow-md p-6 lg:sticky lg:top-24">

              <div className="flex items-center gap-3 mb-7">

                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
                  🧾
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900">
                    Order Summary
                  </h2>

                  <p className="text-gray-500 text-sm">
                    {totalItems} items in your order
                  </p>
                </div>

              </div>

              {/* ORDER ITEMS */}
              <div className="space-y-4 max-h-72 overflow-y-auto pr-1">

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

                      <p className="text-gray-500 text-sm mt-1">
                        Quantity: {item.quantity}
                      </p>

                    </div>

                    <p className="font-bold text-gray-900">
                      ₹{Number(item.price) * Number(item.quantity || 1)}
                    </p>

                  </div>
                ))}

              </div>

              {/* PRICE */}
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
                    Total Amount
                  </span>

                  <span className="text-2xl font-extrabold text-orange-500">
                    ₹{grandTotal.toFixed(2)}
                  </span>

                </div>

              </div>

              {/* SAFE PAYMENT INFO */}
              <div className="mt-7 bg-green-50 rounded-2xl p-4">

                <p className="text-green-700 font-bold text-sm">
                  🔒 Secure Order
                </p>

                <p className="text-green-700/80 text-xs mt-2 leading-5">
                  Your order details are saved locally for this demo.
                </p>

              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}

export default Payment;
