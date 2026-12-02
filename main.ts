// Seriously Upgraded Fried Rice Recipe — make.fun entry.
// Deterministic: writes one fixed recipe text to /output/entry.txt.
// No network, no randomness, no timestamps, no absolute paths in output.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE: string = `KIMCHI-CHARRED CORN FRIED RICE (serves 2)
Sauce: 2 tbsp gochujang, 1 tbsp soy sauce, 1 tbsp kimchi brine, 1 tsp sesame oil, 1 tsp sugar. Protein: 120g chopped kimchi + 100g diced spam. Veg: 80g charred corn, 2 spring onions. Egg: 2, fried sunny-side up. Aromatics: 3 garlic cloves, 1 tsp ginger.
Wok on high 2 min until smoking. Add 1 tbsp oil; fry spam 2 min until the edges crisp and the fat renders. Add garlic, ginger, kimchi; fry 1 min. Add 3 cups cold day-old rice; press flat, leave 90 sec for a crust. Add sauce; toss 1 min. Stir in corn and spring onions; toss 30 sec. Top each bowl with a fried egg and a snow of grated cheddar that melts on contact — salty, melty, gone in three bites.
Variations: swap spam for 150g mushrooms, or use pineapple instead of corn.
Tips: (1) Cold rice only — warm rice turns to mush. (2) Don't stir for the first 90 sec; the browned crust is the wok hei. (3) Fry the egg separately — a broken yolk in the pan makes the rice soggy.`;

function main(): void {
  const chars: number = [...RECIPE].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`recipe must be 1-1000 characters, got ${chars}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RECIPE, "utf8");
}

main();
