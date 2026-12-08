
import { useState } from "react";
import { Link } from "react-router-dom";

function Offers() {
  const [copiedCode, setCopiedCode] = useState("");

  const offers = [
    {
      id: 1,
      emoji: "🍔",
      discount: "50% OFF",
      title: "First Order Special",
      description: "A delicious welcome treat on your first order.",
      code: "WELCOME50",
      tag: "NEW CUSTOMER",
      gradient: "from-orange-500 to-red-500",
    },
    {
      id: 2,
      emoji: "🍕",
      discount: "30% OFF",
      title: "Food Lover Deal",
      description: "Enjoy your favourite meals at amazing prices.",
      code: "YUMMY30",
      tag: "POPULAR DEAL",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      emoji: "🛵",
      discount: "FREE DELIVERY",
      title: "Delivery on Us",
      description: "Save on delivery charges and enjoy your food.",
      code: "FREEDEL",
      tag: "DELIVERY DEAL",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      id: 4,
      emoji: "🍟",
      discount: "20% OFF",
      title: "Weekend Special",
      description: "Make your weekends more delicious with QuickBite.",
      code: "WEEKEND20",
      tag: "WEEKEND DEAL",
      gradient: "from-blue-500 to-indigo-600",
    },
  ];

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);

      setTimeout(() => {
        setCopiedCode("");
      }, 2000);
    } catch (error) {
      window.prompt("Copy your coupon code:", code);
    }
  };

  return (
    <main className="w-full min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="px-4 md:px-8 pt-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 text-white">

          {/* Decorative Circles */}
          <div className="absolute -top-20 -right-10 w-72 h-72 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-32 right-52 w-80 h-80 bg-white/10 rounded-full"></div>

          <div className="relative z-10 grid md:grid-cols-2 items-center gap-8 px-7 py-12 md:px-14 md:py-16">

            <div>
              <span className="inline-block bg-white/20 border border-white/20 px-4 py-2 rounded-full text-sm font-bold">
                🎉 QUICKBITE SPECIALS
              </span>

              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-6">
                Big Deals.
                <br />
                Bigger
                <span className="text-yellow-200"> Smiles!</span>
              </h1>

              <p className="text-orange-50 text-lg mt-5 max-w-lg">
                Good food tastes even better with amazing offers.
                Grab your favourite deals from QuickBite!
              </p>

              <Link
                to="/restaurants"
                className="inline-flex mt-8 bg-white text-orange-600 px-8 py-4 rounded-full font-extrabold shadow-lg hover:bg-yellow-100 hover:scale-105 transition"
              >
                Order Now →
              </Link>
            </div>

            {/* Hero Illustration */}
            <div className="flex justify-center items-center">
              <div className="relative">

                <div className="w-60 h-60 md:w-80 md:h-80 rounded-full bg-white/15 flex items-center justify-center">
                  <div className="text-9xl md:text-[170px] drop-shadow-2xl">
                    🍕
                  </div>
                </div>

                <div className="absolute -top-2 -right-5 bg-yellow-300 text-orange-900 rounded-2xl px-5 py-3 shadow-xl -rotate-6">
                  <p className="text-2xl font-black">50% OFF</p>
                  <p className="text-xs font-bold text-center">SPECIAL DEAL</p>
                </div>

                <div className="absolute -bottom-2 -left-8 bg-white text-gray-900 rounded-2xl px-5 py-3 shadow-xl rotate-6">
                  <p className="font-extrabold">🛵 Free Delivery</p>
                  <p className="text-xs text-gray-500">Enjoy your meal!</p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* OFFERS HEADING */}
      <section className="w-full px-4 md:px-8 pt-14">

        <div className="text-center mb-10">
          <span className="text-orange-500 font-bold tracking-widest text-sm">
            EXCLUSIVE DEALS
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">
            Today's Best Offers
          </h2>

          <p className="text-gray-500 mt-3 text-base md:text-lg">
            Save more on every delicious moment.
          </p>
        </div>

        {/* OFFER CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 flex flex-col"
            >

              {/* Colourful Offer Header */}
              <div className={`relative bg-gradient-to-r ${offer.gradient} text-white p-7 text-center overflow-hidden`}>

                <span className="absolute top-3 right-3 bg-white/20 rounded-full px-3 py-1 text-xs font-bold">
                  {offer.tag}
                </span>

                <div className="text-6xl mt-5 mb-3">
                  {offer.emoji}
                </div>

                <h3 className="text-3xl font-extrabold">
                  {offer.discount}
                </h3>

                <p className="mt-2 text-white/90 font-medium">
                  {offer.title}
                </p>

              </div>

              {/* Offer Details */}
              <div className="p-6 flex flex-col flex-grow text-center">

                <p className="text-gray-500 text-sm leading-6 min-h-12">
                  {offer.description}
                </p>

                <div className="mt-5 border-2 border-dashed border-orange-300 bg-orange-50 rounded-xl p-4">

                  <p className="text-gray-500 text-xs font-semibold tracking-widest">
                    YOUR COUPON CODE
                  </p>

                  <h4 className="text-xl font-extrabold text-orange-600 mt-2 tracking-wider">
                    {offer.code}
                  </h4>

                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(offer.code)}
                  className={`w-full mt-5 py-3 rounded-xl font-bold transition duration-200 ${
                    copiedCode === offer.code
                      ? "bg-green-500 text-white"
                      : "bg-orange-500 text-white hover:bg-orange-600"
                  }`}
                >
                  {copiedCode === offer.code
                    ? "✓ Coupon Copied!"
                    : "Copy Coupon →"}
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* WHY QUICKBITE OFFERS */}
      <section className="px-4 md:px-8 py-16">

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">

          <div className="text-center mb-10">
            <p className="text-orange-500 font-bold tracking-widest text-sm">
              MORE REASONS TO SMILE
            </p>

            <h2 className="text-3xl font-extrabold text-gray-900 mt-3">
              Why Love QuickBite Deals?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-9">

            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center text-4xl mx-auto">
                💰
              </div>

              <h3 className="font-bold text-xl mt-5">
                Save More
              </h3>

              <p className="text-gray-500 mt-2">
                Enjoy exciting deals on your favourite food.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center text-4xl mx-auto">
                🛵
              </div>

              <h3 className="font-bold text-xl mt-5">
                Easy Ordering
              </h3>

              <p className="text-gray-500 mt-2">
                Find your favourite restaurants with ease.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center text-4xl mx-auto">
                ❤️
              </div>

              <h3 className="font-bold text-xl mt-5">
                More Happiness
              </h3>

              <p className="text-gray-500 mt-2">
                Make every food moment more special.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* HOW TO USE COUPONS */}
      <section className="px-4 md:px-8 pb-16">

        <div className="text-center mb-10">
          <p className="text-orange-500 font-bold tracking-widest text-sm">
            SIMPLE & EASY
          </p>

          <h2 className="text-3xl font-extrabold text-gray-900 mt-3">
            How To Use Your Coupon?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

          <div className="bg-orange-50 rounded-3xl p-7 text-center">
            <div className="text-5xl">🍽️</div>
            <h3 className="text-xl font-bold mt-4">
              01. Choose Food
            </h3>
            <p className="text-gray-500 mt-2">
              Explore restaurants and select your favourite dishes.
            </p>
          </div>

          <div className="bg-purple-50 rounded-3xl p-7 text-center">
            <div className="text-5xl">📋</div>
            <h3 className="text-xl font-bold mt-4">
              02. Copy Code
            </h3>
            <p className="text-gray-500 mt-2">
              Choose an offer and copy its coupon code.
            </p>
          </div>

          <div className="bg-green-50 rounded-3xl p-7 text-center">
            <div className="text-5xl">🎉</div>
            <h3 className="text-xl font-bold mt-4">
              03. Enjoy Deals
            </h3>
            <p className="text-gray-500 mt-2">
              Keep your coupon ready for checkout.
            </p>
          </div>

        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="px-4 md:px-8 pb-14">

        <div className="rounded-3xl bg-gray-900 text-white text-center p-9 md:p-14">

          <div className="text-5xl">
            🍔 🍕 🍟
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold mt-5">
            Hungry for Something Delicious?
          </h2>

          <p className="text-gray-300 mt-3">
            Your favourite food is waiting for you.
          </p>

          <Link
            to="/restaurants"
            className="inline-block mt-7 bg-orange-500 px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition"
          >
            Explore Restaurants →
          </Link>

        </div>
      </section>

      {/* DEMO NOTICE */}
      <p className="text-center text-xs text-gray-400 px-4 pb-8">
        Demo coupons: codes can be copied, but automatic discount calculation
        at checkout is not connected yet.
      </p>

    </main>
  );
}

export default Offers;
