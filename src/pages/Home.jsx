
import { Link } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";
import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";

function Home() {
  const categories = [
    { emoji: "🍕", name: "Pizza" },
    { emoji: "🍔", name: "Burger" },
    { emoji: "🍛", name: "Biryani" },
    { emoji: "🍜", name: "Chinese" },
    { emoji: "🥗", name: "Healthy" },
    { emoji: "🍰", name: "Desserts" },
    { emoji: "🥤", name: "Drinks" },
  ];

  return (
    <main className="w-full bg-gray-50">

      {/* HERO SECTION */}
      <section className="w-full px-4 md:px-8 py-8">
        <div className="w-full max-w-none mx-auto rounded-3xl overflow-hidden bg-gradient-to-r from-orange-500 via-orange-500 to-red-500 text-white">

          <div className="grid md:grid-cols-2 items-center">

            <div className="p-8 md:p-14">
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">
                🍽️ Delicious Food, Delivered Fast
              </span>

              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-7">
                Hungry?
                <br />
                Let’s Order Your
                <span className="text-yellow-200"> Favourite Food!</span>
              </h1>

              <p className="text-orange-50 mt-5 text-lg">
                Discover the best restaurants and enjoy delicious meals
                delivered straight to your doorstep.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/restaurants"
                  className="bg-white text-orange-600 px-7 py-3 rounded-full font-bold hover:bg-orange-50 transition"
                >
                  Order Now →
                </Link>

                <Link
                  to="/offers"
                  className="border-2 border-white text-white px-7 py-3 rounded-full font-bold hover:bg-white hover:text-orange-600 transition"
                >
                  View Offers
                </Link>
              </div>

              <div className="flex flex-wrap gap-8 mt-10">
                <div>
                  <h3 className="text-2xl font-bold">50+</h3>
                  <p className="text-sm text-orange-100">Food Items</p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold">20+</h3>
                  <p className="text-sm text-orange-100">Restaurants</p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold">Fast</h3>
                  <p className="text-sm text-orange-100">Delivery</p>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-10 flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
                alt="Delicious food"
                className="w-full max-w-lg h-72 md:h-96 object-cover rounded-3xl shadow-2xl"
              />
            </div>

          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="w-full py-14 px-4 md:px-8 bg-white">
        <div className="w-full max-w-none mx-auto">

          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-orange-500 font-semibold">
                EXPLORE FOOD
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                Explore Categories
              </h2>

              <p className="text-gray-500 mt-2">
                Choose your favourite food
              </p>
            </div>

            <Link
              to="/categories"
              className="text-orange-500 font-bold hover:text-orange-600"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5">
            {categories.map((category) => (
              <CategoryCard
                key={category.name}
                emoji={category.emoji}
                name={category.name}
              />
            ))}
          </div>

        </div>
      </section>

      {/* POPULAR RESTAURANTS */}
      <section className="w-full py-14 px-4 md:px-8 bg-gray-50">
        <div className="w-full max-w-none mx-auto">

          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-orange-500 font-semibold">
                TOP PLACES
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                Popular Restaurants
              </h2>

              <p className="text-gray-500 mt-2">
                Discover the best restaurants near you
              </p>
            </div>

            <Link
              to="/restaurants"
              className="text-orange-500 font-bold hover:text-orange-600"
            >
              View All →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

            <RestaurantCard
              image="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
              name="Pizza Palace"
              rating="4.5"
              cuisine="Pizza, Italian"
              time="25-30 min"
            />

            <RestaurantCard
              image="https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=700"
              name="Burger House"
              rating="4.7"
              cuisine="Burgers, Fast Food"
              time="20-25 min"
            />

            <RestaurantCard
  image="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
  name="Biryani Hub"
  rating="4.6"
  cuisine="Biryani, Indian"
  time="30-35 min"
/>

          </div>
        </div>
      </section>

      {/* SPECIAL OFFER BANNER */}
      <section className="w-full px-4 md:px-8 py-8 bg-white">
        <div className="w-full max-w-none mx-auto bg-gray-900 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-white">

          <div>
            <span className="text-orange-400 font-bold">
              SPECIAL OFFER 🎉
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
              Delicious Deals Are Waiting!
            </h2>

            <p className="text-gray-300 mt-3">
              Explore our latest offers and enjoy your favourite food.
            </p>

            <Link
              to="/offers"
              className="inline-block mt-6 bg-orange-500 px-7 py-3 rounded-full font-bold hover:bg-orange-600 transition"
            >
              Explore Offers →
            </Link>
          </div>

          <div className="text-8xl md:text-9xl">
            🍕
          </div>
        </div>
      </section>

      {/* POPULAR DISHES */}
      <section className="w-full py-14 px-4 md:px-8 bg-gray-50">
        <div className="w-full max-w-none mx-auto">

          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-orange-500 font-semibold">
                CUSTOMER FAVOURITES
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-2">
                Popular Dishes
              </h2>

              <p className="text-gray-500 mt-2">
                Most loved dishes by our customers
              </p>
            </div>

            <Link
              to="/search"
              className="text-orange-500 font-bold hover:text-orange-600"
            >
              View All →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

            <FoodCard
              image="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700"
              name="Cheese Pizza"
              rating="4.6"
              price="249"
              description="Cheesy pizza with fresh toppings"
            />

            <FoodCard
              image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
              name="Classic Burger"
              rating="4.7"
              price="199"
              description="Juicy burger with fresh vegetables"
            />

            <FoodCard
              image="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
              name="Chicken Biryani"
              rating="4.8"
              price="299"
              description="Aromatic biryani with tender chicken"
            />

            <FoodCard
              image="https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=700"
              name="White Sauce Pasta"
              rating="4.5"
              price="229"
              description="Creamy pasta with delicious herbs"
            />

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="w-full py-16 px-4 md:px-8 bg-white">
        <div className="w-full max-w-none mx-auto text-center">

          <h2 className="text-3xl font-bold text-gray-900">
            Why Choose QuickBite?
          </h2>

          <p className="text-gray-500 mt-3">
            Making your food ordering experience better.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

            <div className="p-7 rounded-2xl bg-orange-50">
              <div className="text-5xl">🚀</div>
              <h3 className="text-xl font-bold mt-4">Fast Delivery</h3>
              <p className="text-gray-500 mt-2">
                Enjoy quick and convenient food delivery.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-orange-50">
              <div className="text-5xl">🍽️</div>
              <h3 className="text-xl font-bold mt-4">Fresh Food</h3>
              <p className="text-gray-500 mt-2">
                Discover delicious meals from restaurants.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-orange-50">
              <div className="text-5xl">💳</div>
              <h3 className="text-xl font-bold mt-4">Easy Ordering</h3>
              <p className="text-gray-500 mt-2">
                A simple and convenient ordering experience.
              </p>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
