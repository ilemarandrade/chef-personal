import type { Chip } from "@/components/ChipInput";

export interface MockRecipe {
  name: string;
  summary: string;
  time: string;
  difficulty: string;
  servings: string;
  equipment: string;
  steps: { title: string; text: string }[];
  tip: string;
}

interface ChefMock {
  ingredients: Chip[];
  recipes: MockRecipe[];
}

export const CHEF_TAGS = ["Claude", "Vision", "React"];

const chefMock: Record<"en" | "es", ChefMock> = {
  en: {
    ingredients: [
      { label: "Tomato", qty: "3" },
      { label: "Egg", qty: "4" },
      { label: "Feta cheese" },
      { label: "Onion", unsure: true },
      { label: "Basil" },
    ],
    recipes: [
      {
        name: "Shakshuka with feta and basil",
        summary:
          "Eggs gently cooked in a tomato and onion sauce, finished with crumbled feta and fresh basil.",
        time: "25 min",
        difficulty: "Easy",
        servings: "2 servings",
        equipment: "1 pan",
        steps: [
          { title: "Make the base", text: "Chop the onion and sauté it 4 min with oil and a pinch of salt." },
          { title: "Add the tomato", text: "Dice the 3 tomatoes, add them and cook 8 min until thick." },
          { title: "Set the eggs", text: "Make 4 wells in the sauce, crack an egg into each and cover 6 min on low heat." },
          { title: "Finish", text: "Crumble the feta and basil on top. Serve straight from the pan." },
        ],
        tip: "If the cheese isn't feta, any fresh cheese works.",
      },
      {
        name: "Tomato and feta omelette",
        summary:
          "A quick fluffy omelette filled with fresh tomato, feta and torn basil.",
        time: "15 min",
        difficulty: "Easy",
        servings: "2 servings",
        equipment: "1 pan",
        steps: [
          { title: "Beat the eggs", text: "Beat the 4 eggs with a pinch of salt." },
          { title: "Prep the filling", text: "Dice the tomatoes and crumble the feta." },
          { title: "Cook", text: "Pour the eggs into a hot oiled pan and cook 2 min on medium heat." },
          { title: "Fill and fold", text: "Add the filling and basil, fold in half and serve." },
        ],
        tip: "Drain the tomato first so the omelette doesn't get watery.",
      },
    ],
  },
  es: {
    ingredients: [
      { label: "Tomate", qty: "3" },
      { label: "Huevo", qty: "4" },
      { label: "Queso feta" },
      { label: "Cebolla", unsure: true },
      { label: "Albahaca" },
    ],
    recipes: [
      {
        name: "Shakshuka con feta y albahaca",
        summary:
          "Huevos cocidos a fuego lento en una salsa de tomate y cebolla, terminados con feta desmenuzado y albahaca fresca.",
        time: "25 min",
        difficulty: "Fácil",
        servings: "2 porciones",
        equipment: "1 sartén",
        steps: [
          { title: "Haz la base", text: "Pica la cebolla y sofríela 4 min con aceite y una pizca de sal." },
          { title: "Añade el tomate", text: "Corta los 3 tomates en cubos, súmalos y cocina 8 min hasta que espese." },
          { title: "Cuaja los huevos", text: "Haz 4 huecos en la salsa, casca un huevo en cada uno y tapa 6 min a fuego bajo." },
          { title: "Termina", text: "Desmenuza el feta y la albahaca por encima. Sirve directo en la sartén." },
        ],
        tip: "Si el queso no es feta, cualquier queso fresco funciona.",
      },
      {
        name: "Tortilla de tomate y feta",
        summary:
          "Una tortilla rápida y esponjosa rellena de tomate fresco, feta y albahaca.",
        time: "15 min",
        difficulty: "Fácil",
        servings: "2 porciones",
        equipment: "1 sartén",
        steps: [
          { title: "Bate los huevos", text: "Bate los 4 huevos con una pizca de sal." },
          { title: "Prepara el relleno", text: "Corta los tomates en cubos y desmenuza el feta." },
          { title: "Cocina", text: "Vierte los huevos en una sartén caliente con aceite y cocina 2 min a fuego medio." },
          { title: "Rellena y dobla", text: "Añade el relleno y la albahaca, dobla por la mitad y sirve." },
        ],
        tip: "Escurre el tomate antes para que la tortilla no quede aguada.",
      },
    ],
  },
};

export default chefMock;
