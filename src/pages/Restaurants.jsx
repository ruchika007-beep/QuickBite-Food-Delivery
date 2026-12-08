
import RestaurantCard from "../components/RestaurantCard";

function Restaurants() {
  const restaurants = [
    {
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
      name: "Pizza Palace",
      rating: "4.5",
      cuisine: "Pizza, Italian",
      time: "25-30 min",
    },
    {
      image:
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=700",
      name: "Burger House",
      rating: "4.7",
      cuisine: "Burgers, Fast Food",
      time: "20-25 min",
    },
    {
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700",
      name: "Biryani Hub",
      rating: "4.6",
      cuisine: "Biryani, Indian",
      time: "30-35 min",
    },
    {
      image:
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=700",
      name: "Pasta Corner",
      rating: "4.4",
      cuisine: "Pasta, Italian",
      time: "25-30 min",
    },
    {
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
      name: "Healthy Bowl",
      rating: "4.5",
      cuisine: "Healthy Food, Salads",
      time: "20-30 min",
    },
    {
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=700",
      name: "Sweet Treats",
      rating: "4.8",
      cuisine: "Cakes, Desserts",
      time: "20-25 min",
    },
  ];

  return (
    <main className="w-full min-h-screen bg-gray-50 px-4 md:px-8 py-10">

      {/* Page Heading */}
      <div className="w-full mb-10">
        <p className="text-orange-500 font-semibold tracking-wide">
          DISCOVER FOOD
        </p>

        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
          Explore Restaurants
        </h1>

        <p className="text-gray-500 mt-3 text-base md:text-lg">
          Find your favourite restaurants and order delicious food.
        </p>
      </div>

      {/* Restaurant Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 w-full">

        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.name}
            image={restaurant.image}
            name={restaurant.name}
            rating={restaurant.rating}
            cuisine={restaurant.cuisine}
            time={restaurant.time}
          />
        ))}

      </div>

    </main>
  );
}

export default Restaurants;
