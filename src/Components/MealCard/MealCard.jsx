import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function MealCard({ meal }) {
  return <>
    <div className="
      relative bg-white rounded-3xl shadow-lg
      w-full max-w-sm pt-20 pb-6 px-4
      flex flex-col items-center
      transition hover:shadow-xl
      group
    ">
           <div className="absolute -top-16 left-1/2 -translate-x-1/2">
       <img
  src={meal.strMealThumb}
  alt={meal.strMeal}
  className="w-32 h-32 rounded-full object-cover spin-hover"
/>
      </div>

         <h3 className="font-semibold text-lg mt-2 text-center">
        {meal.strMeal}
      </h3>

           <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
        <i className="fa-solid fa-earth-americas text-green-400"></i>
        {meal.strArea}
      </p>

      {/* Button */}
      <Link
        to={`/meal/${meal.idMeal}`}
        className="
          inline-block mt-4
          bg-green-500 text-white
          px-6 py-2 rounded-full
          transition
          hover:bg-green-600
        "
      >
        View Recipe
      </Link>
    </div>
 </>
}
