// Removed unused import

export async function fetchRecipeById(id: string) {
  const res = await fetch(`/api/recipes/${id}`);
  if (!res.ok) throw new Error("Recipe not found");
  return await res.json();
}