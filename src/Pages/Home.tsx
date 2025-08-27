import { useEffect, useState } from "react";
import SearchBar from "../Components/SearchBar";
import RecipeList from "../Components/RecipeList";
import Pagination from "../Components/Pagination";
import { fetchRecipes } from "../services/api";
import type { Recipe } from "../types/recipe";


const Home = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filtered, setFiltered] = useState<Recipe[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const recipesPerPage = 6;

  useEffect(() => {
    const loadRecipes = async () => {
      try {
        const data = await fetchRecipes();

        const recipeArray: Recipe[] = Array.isArray(data)
          ? data
          : (data && "recipes" in data && Array.isArray((data as { recipes: Recipe[] }).recipes))
          ? (data as { recipes: Recipe[] }).recipes
          : [];

        setRecipes(recipeArray);
        setFiltered(recipeArray);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        setError("Failed to load recipes");
      } finally {
        setLoading(false);
      }
    };

    loadRecipes();
  }, []);

  const handleSearch = (query: string) => {
    const result = recipes.filter((r) =>
      r.title.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(result);
    setCurrentPage(1);
  };

  const indexOfLast = currentPage * recipesPerPage;
  const indexOfFirst = indexOfLast - recipesPerPage;
  const currentRecipes = filtered.slice(indexOfFirst, indexOfLast);

  if (loading) return <p className="text-center">Loading recipes...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="container mx-auto p-6">
      <SearchBar placeholder="Search recipes..." onSearch={handleSearch} />
      <RecipeList recipes={currentRecipes} />
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(filtered.length / recipesPerPage)}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default Home;
