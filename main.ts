import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `SMOKY BROWN-BUTTER FRIED RICE
Sauce: 2 tbsp light soy; 1 tsp dark soy, oyster sauce, sugar, sesame oil; 1/2 tsp white pepper.
Protein: 150g shrimp + 80g diced Chinese sausage.
Veg: 100g peas, 80g diced carrot, 3 sliced spring onions.
Eggs: 3, beaten, pinch of salt.
Aromatics: 4 garlic cloves minced, 1 shallot, 1 chili sliced.
Upgrade: 30g brown butter + 1 tbsp crispy chili oil.
1. Wok smoking on high, 2 tbsp oil: shrimp 60 sec till pink; remove.
2. Medium: sausage 2 min till crisp; aromatics 30 sec.
3. High: eggs in, stir 20 sec to ribbons; push aside.
4. 400g cold day-old rice in, spread flat; 45 sec untouched, toss 2 min.
5. Sauce round hot wok edge (wok hei); toss 1 min; veg + shrimp back, 1 min.
6. Off heat: nutty brown butter + spring onion in; chili oil on top.
Variations: (a) 150g pork belly + 80g kimchi, no shrimp. (b) 150g tofu + 100g mushrooms, no oyster sauce.
Tips: 1) Cold rice = separate grains. 2) 45 sec still = smoky crust. 3) Sauce on wok edge = no mush.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const length = recipe.length;

if (length < 1 || length > 1000) {
  console.error(`Recipe length ${length} is outside 1-1000 characters`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${length} characters) to ${outDir}`);
process.exit(0);
