function Hero() {
  return (
    <section className="bg-orange-50 min-h-[540px] flex items-center px-6 md:px-12 lg:px-16">

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>

          <p className="text-orange-600 font-bold text-lg mb-4">
            🍔 Delicious food at your doorstep
          </p>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Delicious Food,
            <br />
            <span className="text-orange-500">
              Delivered Fast
            </span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 max-w-xl leading-8">
            Order your favorite meals from the best restaurants
            near you and enjoy delicious food at your doorstep.
          </p>

          {/* Search Box */}
          <div className="mt-8 flex items-center bg-white rounded-full shadow-lg p-2 w-full max-w-xl">

            <input
              type="text"
              placeholder="Search for food or restaurant..."
              className="flex-1 px-5 py-3 bg-transparent outline-none text-gray-700"
            />

            <button
              type="button"
              className="bg-orange-500 text-white px-7 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
            >
              Search
            </button>

          </div>

          {/* Order Now Button */}
          <button
            type="button"
            className="mt-6 bg-orange-500 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-orange-600 transition shadow-md"
          >
            Order Now →
          </button>

        </div>

        {/* Right Side */}
        <div className="flex justify-center items-center">

          <div className="text-[180px] md:text-[230px]">
            🍔
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;