
import { useCart } from "../context/CartContext";

function FoodCard({ image, name, rating, price, description }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      image,
      name,
      rating,
      price,
      description,
    });
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col h-full group">

      {/* Food Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-52 object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* Food Details */}
      <div className="p-5 flex flex-col flex-grow">

        <div className="flex justify-between items-center gap-2">
          <h3 className="text-lg md:text-xl font-bold text-gray-900">
            {name}
          </h3>

          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm font-semibold whitespace-nowrap">
            ⭐ {rating}
          </span>
        </div>

        <p className="text-gray-500 text-sm mt-3 flex-grow">
          {description}
        </p>

        {/* Price */}
        <div className="mt-5">
          <p className="text-2xl font-extrabold text-gray-900">
            ₹{price}
          </p>
        </div>

        {/* Add To Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full mt-4 bg-orange-500 text-white py-3 rounded-xl font-bold text-base hover:bg-orange-600 active:scale-95 transition duration-200 shadow-sm"
        >
          + Add to Cart
        </button>

      </div>
    </div>
  );
}

export default FoodCard;
