import { Link } from "react-router-dom";
import type { Recipe } from "../types/recipe";

const RecipeCard: React.FC<{ recipe: Recipe }> = ({ recipe }) => {
  const isExternalUrl =
    typeof recipe.id === "string" && (recipe.id as string).startsWith("https");
  return (
    <div className="w-80 bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl group mt-10 ml-10">
      <div className="relative h-48 bg-gradient-to-tr from-blue-100 to-blue-200 flex items-center justify-center">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-40 w-40 object-cover rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex-1 flex flex-col px-5 py-4">
        <h2 className="text-xl font-bold text-blue-700 mb-1 group-hover:text-blue-900 transition-colors duration-300">
          {recipe.title}
        </h2>
        <p className="text-sm text-gray-500 mb-4">{recipe.category}</p>

        {isExternalUrl ? (
          <a
            href={typeof recipe.id === "number" ? recipe.id.toString() : recipe.id}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto self-start px-4 py-2 rounded-full bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-all duration-300 hover:scale-105"
          >
            View Details →
          </a>
        ) : (
          <Link
            to={`/recipe/${recipe.id}`}
            className="mt-auto self-start px-4 py-2 rounded-full bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition-all duration-300 hover:scale-105"
          >
            View Details →
          </Link>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;
