
import { Link } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";

function Categories() {
  const categories = [
    { emoji: "🍕", name: "Pizza" },
    { emoji: "🍔", name: "Burger" },
    { emoji: "🍛", name: "Biryani" },
    { emoji: "🍜", name: "Chinese" },
    { emoji: "🥗", name: "Healthy" },
    { emoji: "🍰", name: "Desserts" },
    { emoji: "🥤", name: "Drinks" },
    { emoji: "🌮", name: "Mexican" },
    { emoji: "🍝", name: "Pasta" },
    { emoji: "🍗", name: "Chicken" },
    { emoji: "🥪", name: "Sandwich" },
    { emoji: "☕", name: "Beverages" },
  ];

  const featuredFood = [
    {
      name: "Pizza Collection",
      subtitle: "Cheesy, delicious and full of flavour",
      emoji: "🍕",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700",
    },
    {
      name: "Burger Collection",
      subtitle: "Juicy burgers for every craving",
      emoji: "🍔",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    },
    {
      name: "Biryani Collection",
      subtitle: "Aromatic and delicious Indian meals",
      emoji: "🍛",
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700",
    },
    {
      name: "Dessert Collection",
      subtitle: "Sweet treats to make your day",
      emoji: "🍰",
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=700",
    },
  ];

  return (
    <main className="w-full min-h-screen bg-gray-50">

      {/* HERO SECTION */}
      <section className="px-4 md:px-8 pt-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-orange-500 to-red-500 text-white">

          <div className="absolute -right-16 -top-24 w-80 h-80 bg-white/10 rounded-full" />
          <div className="absolute -right-10 -bottom-36 w-80 h-80 bg-white/10 rounded-full" />

          <div className="relative grid md:grid-cols-2 items-center gap-8 p-8 md:p-14">

            <div>
              <span className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-bold">
                🍽️ EXPLORE YOUR TASTE
              </span>

              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-7">
                Discover Your
                <br />
                Favourite
                <span className="text-yellow-200"> Food!</span>
              </h1>

              <p className="text-orange-50 text-lg mt-5 max-w-xl">
                From cheesy pizza to delicious biryani, explore
                different food categories and find something
                special for every craving.
              </p>

              <Link
                to="/restaurants"
                className="inline-block mt-8 bg-white text-orange-600 px-8 py-4 rounded-full font-extrabold hover:bg-yellow-100 transition shadow-lg"
              >
                Explore Restaurants →
              </Link>

              <div className="flex flex-wrap gap-8 mt-9">
                <div>
                  <h3 className="text-2xl font-bold">12+</h3>
                  <p className="text-orange-100 text-sm">
                    Categories
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold">Fresh</h3>
                  <p className="text-orange-100 text-sm">
                    Food Choices
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold">Easy</h3>
                  <p className="text-orange-100 text-sm">
                    Ordering
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 bg-white/15 rounded-full flex items-center justify-center">
                  <span className="text-9xl md:text-[170px]">
                    🍔
                  </span>
                </div>

                <div className="absolute -top-3 -right-5 bg-yellow-300 text-orange-900 px-5 py-3 rounded-2xl font-extrabold shadow-xl -rotate-6">
                  Yummy Food!
                </div>

                <div className="absolute -bottom-3 -left-6 bg-white text-gray-900 px-5 py-3 rounded-2xl font-bold shadow-xl rotate-6">
                  ❤️ Made for Food Lovers
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CATEGORY COLLECTION */}
      <section className="w-full px-4 md:px-8 py-14">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">

          <div>
            <p className="text-orange-500 font-bold tracking-widest text-sm">
              FIND YOUR FAVOURITE
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
              Explore Food Categories
            </h2>

            <p className="text-gray-500 mt-3">
              What are you craving today?
            </p>
          </div>

          <Link
            to="/search"
            className="text-orange-500 font-bold hover:text-orange-600"
          >
            Search Food →
          </Link>

        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">

          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              emoji={category.emoji}
              name={category.name}
            />
          ))}

        </div>
      </section>

      {/* FEATURED FOOD COLLECTIONS */}
      <section className="w-full px-4 md:px-8 py-14 bg-white">

        <div className="mb-9">
          <p className="text-orange-500 font-bold tracking-widest text-sm">
            CUSTOMER FAVOURITES
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
            Popular Food Collections
          </h2>

          <p className="text-gray-500 mt-3">
            Explore some delicious food collections.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {featuredFood.map((food) => (
            <Link
              to="/search"
              key={food.name}
              className="group bg-gray-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="relative h-56 overflow-hidden">

                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white flex items-center justify-center text-2xl shadow">
                  {food.emoji}
                </div>

              </div>

              <div className="p-5">

                <h3 className="text-xl font-bold text-gray-900">
                  {food.name}
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  {food.subtitle}
                </p>

                <span className="inline-block text-orange-500 font-bold mt-5">
                  Explore Collection →
                </span>

              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* WHY CHOOSE QUICKBITE */}
      <section className="w-full px-4 md:px-8 py-16">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-bold tracking-widest text-sm">
            THE QUICKBITE EXPERIENCE
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">
            Food Makes Everything Better!
          </h2>

          <p className="text-gray-500 mt-3">
            Discover a better way to enjoy your favourite food.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

          <div className="bg-orange-50 rounded-3xl p-8 text-center">
            <div className="text-5xl">🚀</div>

            <h3 className="text-xl font-bold mt-5">
              Fast Delivery
            </h3>

            <p className="text-gray-500 mt-3">
              Enjoy a convenient food ordering experience.
            </p>
          </div>

          <div className="bg-green-50 rounded-3xl p-8 text-center">
            <div className="text-5xl">🥗</div>

            <h3 className="text-xl font-bold mt-5">
              Fresh Choices
            </h3>

            <p className="text-gray-500 mt-3">
              Discover different food categories in one place.
            </p>
          </div>

          <div className="bg-purple-50 rounded-3xl p-8 text-center">
            <div className="text-5xl">❤️</div>

            <h3 className="text-xl font-bold mt-5">
              Easy Ordering
            </h3>

            <p className="text-gray-500 mt-3">
              Find your favourite meals with ease.
            </p>
          </div>

        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="w-full px-4 md:px-8 pb-14">

        <div className="bg-gray-900 rounded-3xl p-8 md:p-14 text-white text-center">

          <div className="text-5xl">
            🍕 🍔 🍰
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold mt-6">
            Your Next Favourite Meal Is Waiting!
          </h2>

          <p className="text-gray-300 mt-4">
            Explore restaurants and discover delicious food.
          </p>

          <Link
            to="/restaurants"
            className="inline-block mt-7 bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition"
          >
            Order Now →
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Categories;
