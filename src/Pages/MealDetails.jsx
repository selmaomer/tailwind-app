import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../Components/Sidebar/Sidebar.jsx"; 
import Footer from "../Components/Footer/Footer.jsx";

export default function MealDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getMealDetails() {
    try {
      setLoading(true);
      let { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );

      if (!data.meals) {
        navigate("/NotFound");
        return;
      }

      setMeal(data.meals[0]);
    } catch (error) {
      navigate("/NotFound");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getMealDetails();
  }, [id]);

  if (loading) {
    return (
      <p className="text-center mt-20 text-gray-500 text-lg">
        Loading meal details...
      </p>
    );
  }

 return <>
  <div className="flex flex-col min-h-screen">
 
    <div className="flex flex-1">

     
      <Sidebar />
  
      <main className="flex-1 overflow-y-auto p-6 bg-[#fdfaf6] pb-32">

          <h1 className="text-4xl font-bold mb-10 mt-10 text-center md:text-left">
          {meal.strMeal}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                   <div className="flex justify-center">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-80 rounded-3xl shadow-lg object-cover"
            />
          </div>
    
          <div className="bg-white rounded-3xl shadow p-6 leading-relaxed text-gray-700 max-h-[500px] overflow-y-auto">
            {meal.strInstructions}
          </div>
                    <div className="bg-white rounded-3xl shadow p-6">
            <h2 className="text-2xl font-semibold mb-4 border-b pb-2">
              Ingredients
            </h2>

            <ul className="space-y-3">
              {Array.from({ length: 20 }).map((_, i) => {
                const ingredient = meal[`strIngredient${i + 1}`];
                const measure = meal[`strMeasure${i + 1}`];
                if (!ingredient || ingredient.trim() === "") return null;

                return (
                  <li
                    key={i}
                    className="flex justify-between border-b pb-2 text-gray-700"
                  >
                    <span>{ingredient}</span>
                    <span className="font-medium">{measure}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
       
        <div className="flex gap-4 mt-8">
          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              className="bg-red-500 text-white px-5 py-2 rounded-full hover:bg-red-600"
            >
              <i class="fa-brands fa-youtube"></i> YouTube
            </a>
          )}
          {meal.strSource && (
            <a
              href={meal.strSource}
              target="_blank"
              className="bg-green-500 text-white px-5 py-2 rounded-full hover:bg-green-600"
            >
             <i class="fa-solid fa-earth-americas"></i> Source
            </a>
          )}
        </div>

      </main>
    </div>

       <Footer />

  </div>
</>
}