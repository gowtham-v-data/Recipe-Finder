import type { Recipe } from "../types/recipe";
import RecipeCard from "./RecipeCard";

const RecipeList: React.FC<{ recipes: Recipe[] }> = ({ recipes }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
};

export default RecipeList;
