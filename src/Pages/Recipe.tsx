import { useEffect, useState } from "react";
import { fetchRecipes } from "../services/api";
import type { Recipe } from "../types/recipe";
import RecipeCard from "../Components/RecipeCard";
import SearchBar from "../Components/SearchBar";

const Recipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filtered, setFiltered] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const data = await fetchRecipes();
        setRecipes(data);
        setFiltered(data);
      } catch {
        setError("⚠️ Failed to load recipes.");
      } finally {
        setLoading(false);
      }
    };
    loadRecipes();
  }, []);

  const handleSearch = (query: string) => {
    const result = recipes.filter(
      (r) =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(result);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFiltered(recipes);
    } else {
      setFiltered(recipes.filter((r) => r.category === category));
    }
  };

  const categories = ["All", ...new Set(recipes.map((r) => r.category))];

  if (loading) return <p className="text-center mt-10">⏳ Loading recipes...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto p-6">

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <SearchBar placeholder="Search recipes, ingredients, or cuisines..." onSearch={handleSearch} />

        <select
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="border px-4 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-400 focus:outline-none"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          😔 No recipes found. Try searching for another dish or cuisine.
        </p>
      )}
    </div>
  );
};

export default Recipes;
