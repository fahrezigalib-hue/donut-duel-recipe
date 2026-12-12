// Donut Duel: Recipes Go Head to Head — make.fun entry
// Writes the donut recipe to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Brown-Butter Miso Donuts (12)
Dough: 500g bread flour, 50g sugar, 7g instant yeast, 8g salt, zest of 1 orange, 240ml milk (38°C), 2 eggs (100g), 60g soft butter, 5ml vanilla.
Glaze: 200g icing sugar, 60g butter, 15g white miso, 45ml milk, 5ml lemon juice; 1.5L neutral oil to fry.
1. Mix flour, sugar, yeast, salt, zest, milk, eggs, vanilla to shaggy dough; rest 10 min.
2. Knead 8-10 min, adding butter spoonful by spoonful, until smooth and elastic.
3. Cover, rise 60-75 min at 24°C until doubled.
4. Roll 1.5cm thick on flour; cut twelve 8cm rings (3cm holes), reroll scraps once. Cover, proof 30-40 min until puffy, dent springs back slowly.
5. Heat oil in deep pot to 175°C. Fry 3-4 at a time 60-75 sec per side until deep golden; drain on rack 5 min. Keep oil 170-180°C.
6. Brown glaze butter 3-4 min until amber/nutty; cool 2 min. Whisk in miso, milk, lemon, icing sugar until glossy.
7. Dip warm tops, drip 10 sec, rest 15 min to set. Pillowy orange crumb, salty-sweet glaze; eat same day.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
