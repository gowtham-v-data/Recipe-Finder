export interface Recipe {
  id: number;
  title: string;
  image: string;
  category: string;
  cuisine?: string;   
  ingredients: string[];
  instructions: string | string[];
}
