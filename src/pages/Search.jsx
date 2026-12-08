import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import FoodCard from "../components/FoodCard";

function Search() {
  const [searchText, setSearchText] = useState("");

  const foods = [
    {
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      name: "Cheese Pizza",
      rating: "4.6",
      price: "249",
      description: "Cheesy pizza with fresh toppings",
    },
    {
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      name: "Classic Burger",
      rating: "4.7",
      price: "199",
      description: "Juicy burger with fresh vegetables",
    },
    {
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
      name: "Chicken Biryani",
      rating: "4.8",
      price: "299",
      description: "Aromatic biryani with tender chicken",
    },
    {
      image:
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
      name: "White Sauce Pasta",
      rating: "4.5",
      price: "229",
      description: "Creamy pasta with delicious herbs",
    },
    {
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349",
      name: "Veg Burger",
      rating: "4.4",
      price: "149",
      description: "Fresh and delicious vegetable burger",
    },
    {
      image:
        "https://images.unsplash.com/photo-1563379091339-03246963d96c",
      name: "Veg Biryani",
      rating: "4.5",
      price: "199",
      description: "Flavorful biryani with fresh vegetables",
    },
  ];

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Header */}
      <section className="bg-orange-50 py-16 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-orange-500 font-semibold text-lg mb-3">
            🔍 Find your favorite food
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Search Food
          </h1>

          <p className="text-gray-600 mt-4">
            Search for your favorite dishes and discover delicious food.
          </p>

          {/* Search Box */}
          <div className="mt-8 flex items-center bg-white rounded-full shadow-lg p-2">

            <FaSearch className="text-gray-400 ml-4" />

            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search for pizza, burger, biryani..."
              className="flex-1 px-4 py-3 outline-none text-gray-700"
            />

            <button
              type="button"
              className="bg-orange-500 text-white px-7 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
            >
              Search
            </button>

          </div>

        </div>

      </section>


      {/* Search Results */}
      <section className="py-14 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            {searchText
              ? `Results for "${searchText}"`
              : "Popular Food"}
          </h2>

          {filteredFoods.length > 0 ? (

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {filteredFoods.map((food) => (
                <FoodCard
                  key={food.name}
                  image={food.image}
                  name={food.name}
                  rating={food.rating}
                  price={food.price}
                  description={food.description}
                />
              ))}

            </div>

          ) : (

            <div className="text-center py-16">

              <div className="text-6xl mb-5">
                😔
              </div>

              <h3 className="text-2xl font-bold text-gray-800">
                No food found
              </h3>

              <p className="text-gray-500 mt-2">
                Try searching for pizza, burger or biryani.
              </p>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Search;