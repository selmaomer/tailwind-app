import { useEffect, useState } from "react";
import Categories from "../Components/Categories/Categories.jsx";
import MealCard from "../Components/MealCard/MealCard.jsx";
import axios from "axios";

import Sidebar from "../Components/Sidebar/Sidebar.jsx";
import Footer from "../Components/Footer/Footer.jsx";
export default function Home() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  async function getMeals() {
    setLoading(true);
    const { data } = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    setMeals(data.meals || []);
    setLoading(false);
  }

  async function fetchMealsByCategory(category) {
    setLoading(true);
    if (category === "All") {
      await getMeals();
      return;
    }
    const { data } = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    setMeals(data.meals || []);
    setLoading(false);
  }

  useEffect(() => {
    getMeals();
  }, []);

  return (
   <div className="flex flex-col min-h-screen">
  <div className="flex flex-1">
    <Sidebar />

    <main className="flex-1 overflow-y-auto p-6 bg-[#fdfaf6] pb-32">
      <h1 className="text-3xl font-bold text-orange-500 mb-6 mt-10">
        Learn, Cook, Eat Your Food
      </h1>

      <Categories onSelect={fetchMealsByCategory} />

      {loading ? (
        <p className="text-center mt-10 text-gray-500">
          Loading meals...
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-20 mt-10">
          {meals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </main>
  </div>

  <Footer />
</div>


  );
}
