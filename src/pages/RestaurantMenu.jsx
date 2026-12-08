
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function RestaurantMenu() {
  const { name } = useParams();
  const restaurantName = decodeURIComponent(name || "");
  const { addToCart } = useCart();

  const [addedItem, setAddedItem] = useState(null);

  // Open page from the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const menuItems = [
    {
      id: 1,
      name: "Veg Burger",
      category: "Fast Food",
      price: 99,
      rating: "4.5",
      description: "Fresh vegetables, cheese and delicious sauce.",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    },
    {
      id: 2,
      name: "Margherita Pizza",
      category: "Italian",
      price: 199,
      rating: "4.8",
      description: "Classic pizza with cheese and fresh toppings.",
      image:
        "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",
    },
    {
      id: 3,
      name: "French Fries",
      category: "Snacks",
      price: 79,
      rating: "4.4",
      description: "Crispy golden fries with tasty seasoning.",
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700",
    },
    {
      id: 4,
      name: "Veg Sandwich",
      category: "Healthy",
      price: 89,
      rating: "4.6",
      description: "Fresh vegetables between toasted bread.",
      image:
        "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
    },
  ];

  const handleAddToCart = (item) => {
    addToCart({
      ...item,
      id: `${restaurantName}-${item.id}`,
      restaurantName,
    });

    setAddedItem(item.id);

    setTimeout(() => {
      setAddedItem(null);
    }, 1500);
  };

  return (
    <main className="w-full min-h-screen bg-gray-50">

      {/* RESTAURANT HEADER */}
      <section className="w-full px-4 md:px-8 pt-8">
        <div className="w-full rounded-3xl overflow-hidden bg-gradient-to-r from-orange-500 to-red-500 text-white p-7 md:p-12">

          <Link
            to="/restaurants"
            className="inline-block text-orange-100 hover:text-white font-semibold mb-8"
          >
            ← Back to Restaurants
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">

            <div>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-bold">
                🍽️ RESTAURANT MENU
              </span>

              <h1 className="text-3xl md:text-5xl font-extrabold mt-7">
                {restaurantName}
              </h1>

              <p className="text-orange-100 mt-4 text-lg">
                Discover delicious food and order your favourites.
              </p>

              <div className="flex flex-wrap gap-6 mt-7 text-sm md:text-base font-semibold">
                <span>⭐ 4.6 Rating</span>
                <span>🕒 25–35 min</span>
                <span>🥗 Fresh Food</span>
              </div>
            </div>

            <div className="text-7xl md:text-9xl text-center">
              🍕
            </div>

          </div>
        </div>
      </section>

      {/* MENU HEADING */}
      <section className="w-full px-4 md:px-8 py-12">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9">

          <div>
            <p className="text-orange-500 font-bold tracking-wider">
              OUR SPECIAL MENU
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
              Explore Delicious Food
            </h2>

            <p className="text-gray-500 mt-3">
              Choose your favourite dish and add it to your cart.
            </p>
          </div>

          <Link
            to="/cart"
            className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition"
          >
            🛒 View Cart
          </Link>

        </div>

        {/* FOOD CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

          {menuItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col h-full"
            >

              {/* FIXED SIZE FOOD IMAGE */}
              <div
                className="w-full shrink-0 overflow-hidden"
                style={{ height: "224px" }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="block w-full h-full object-cover hover:scale-105 transition duration-500"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* FOOD DETAILS */}
              <div className="p-5 flex flex-col flex-grow">

                <div className="flex justify-between items-center gap-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {item.name}
                  </h3>

                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm font-semibold whitespace-nowrap">
                    ⭐ {item.rating}
                  </span>
                </div>

                <span className="text-orange-500 text-sm font-semibold mt-2">
                  {item.category}
                </span>

                <p className="text-gray-500 text-sm mt-3 flex-grow">
                  {item.description}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-2xl font-extrabold text-gray-900">
                    ₹{item.price}
                  </span>

                  <span className="text-green-600 text-sm font-semibold">
                    ● Available
                  </span>
                </div>

                {/* ADD TO CART BUTTON */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 active:scale-95 transition duration-200"
                >
                  {addedItem === item.id
                    ? "✓ Added to Cart"
                    : "+ Add to Cart"}
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* BOTTOM OFFER BANNER */}
      <section className="w-full px-4 md:px-8 pb-12">

        <div className="w-full bg-orange-50 border border-orange-100 rounded-3xl p-8 md:p-12 text-center">

          <div className="text-6xl">
            ❤️
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-5">
            Good Food, Good Mood!
          </h2>

          <p className="text-gray-500 mt-3">
            Delicious food is just a few clicks away.
          </p>

          <Link
            to="/restaurants"
            className="inline-block mt-6 bg-orange-500 text-white px-7 py-3 rounded-full font-bold hover:bg-orange-600 transition"
          >
            Explore More Restaurants →
          </Link>

        </div>
      </section>

    </main>
  );
}

export default RestaurantMenu;
