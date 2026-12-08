
import { useNavigate } from "react-router-dom";

function RestaurantCard({ image, name, rating, cuisine, time }) {
  const navigate = useNavigate();

  const handleViewMenu = () => {
    navigate(`/restaurants/${encodeURIComponent(name)}`);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">

      <img
        src={image}
        alt={name}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">

        <div className="flex justify-between items-center gap-2">
          <h3 className="text-xl font-bold text-gray-900">
            {name}
          </h3>

          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm font-semibold">
            ⭐ {rating}
          </span>
        </div>

        <p className="text-gray-500 mt-3">
          {cuisine}
        </p>

        <p className="text-gray-500 text-sm mt-2">
          🕒 {time}
        </p>

        <button
          type="button"
          onClick={handleViewMenu}
          className="w-full mt-5 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition"
        >
          View Menu →
        </button>

      </div>
    </div>
  );
}

export default RestaurantCard;
