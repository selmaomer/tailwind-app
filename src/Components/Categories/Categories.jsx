import { useEffect, useState } from "react";
import axios from "axios";

export default function Categories({ onSelect }) {
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState("All");

  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(({ data }) => setCategories(data.categories || []));
  }, []);

  const handleSelect = (category) => {
    setActive(category);
    onSelect(category);
  };

  return  <>
   
      <div className="block md:hidden mb-6 mt-6">
        <select
          value={active}
          onChange={(e) => handleSelect(e.target.value)}
          className="w-full p-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="All">All</option>
          {categories.map((cat) => (
            <option key={cat.idCategory} value={cat.strCategory}>
              {cat.strCategory}
            </option>
          ))}
        </select>
      </div>

    <div className="hidden md:flex flex-wrap gap-6 mb-20 mt-6">
        <button
          onClick={() => handleSelect("All")}
          className={`px-4 py-2 rounded-full border transition
            ${
              active === "All"
                ? "bg-black text-white"
                : "bg-white hover:bg-gray-100"
            }`}
        >
          All
        </button>

        {categories.map((cat) => (
          <button
            key={cat.idCategory}
            onClick={() => handleSelect(cat.strCategory)}
            className={`px-4 py-2 rounded-full border transition
              ${
                active === cat.strCategory
                  ? "bg-black text-white"
                  : "bg-white hover:bg-gray-100"
              }`}
          >
            {cat.strCategory}
          </button>
        ))}
      </div>
    </>
 
}
