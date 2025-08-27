import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchRecipeById } from "../services/api";
import type { Recipe } from "../types/recipe";
import { FaArrowLeft } from "react-icons/fa";

const RecipeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    if (id) {
      fetchRecipeById(id).then((data) => setRecipe(data));
    }
  }, [id]);

  if (!recipe)
    return (
      <div className="container mx-auto p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="w-full max-w-md h-64 bg-gray-200 rounded mb-6"></div>
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-5 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-5 bg-gray-200 rounded w-1/3 mb-2"></div>
        </div>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-2xl mt-10">
      <Link
        to="/recipes"
        className="flex items-center text-blue-600 hover:text-blue-800 mb-4 font-semibold"
      >
        <FaArrowLeft className="mr-2" /> Back to Recipes
      </Link>
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full md:w-80 h-64 object-cover rounded-xl shadow-lg"
        />
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-blue-700 mb-2">{recipe.title}</h1>
          <div className="mb-4">
            <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mr-2">
              {recipe.category}
            </span>
            {recipe.cuisine && (
              <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                {recipe.cuisine}
              </span>
            )}
          </div>
          <h2 className="text-lg font-bold mb-2 text-gray-700">Ingredients</h2>
          <ul className="list-disc list-inside mb-4 text-gray-600">
            {recipe.ingredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <h2 className="text-lg font-bold mb-2 text-gray-700">Instructions</h2>
          <ol className="list-decimal list-inside text-gray-600 space-y-2">
            {Array.isArray(recipe.instructions)
              ? recipe.instructions.map((step, idx) => <li key={idx}>{step}</li>)
              : <li>{recipe.instructions}</li>
            }
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
