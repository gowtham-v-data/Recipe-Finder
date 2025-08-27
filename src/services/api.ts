import type { Recipe } from "../types/recipe";

const API_URL = "http://localhost:5000/recipes";

export const fetchRecipes = async (): Promise<Recipe[]> => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch recipes");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const fetchRecipeById = async (id: string | number): Promise<Recipe | null> => {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch recipe details");
    return await res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const fetchRecipesByCategory = async (category: string): Promise<Recipe[]> => {
  try {
    const res = await fetch(`${API_URL}?category=${category}`);
    if (!res.ok) throw new Error("Failed to fetch recipes by category");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const searchRecipes = async (query: string): Promise<Recipe[]> => {
  try {
    const res = await fetch(`${API_URL}?q=${query}`);
    if (!res.ok) throw new Error("Failed to search recipes");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};
