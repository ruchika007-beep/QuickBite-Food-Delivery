function CategoryCard({ emoji, name }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md p-5 text-center cursor-pointer transition hover:-translate-y-1">
      
      <div className="text-5xl mb-3">
        {emoji}
      </div>

      <h3 className="font-semibold text-gray-800">
        {name}
      </h3>

    </div>
  );
}

export default CategoryCard;