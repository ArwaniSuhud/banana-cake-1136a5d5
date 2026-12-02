import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `One-Pound Banana Cake

1 lb (453g) flour, 1 lb (453g) butter, 1 lb (453g) sugar, 1 lb (453g) eggs (about 8), 1 lb (453g) very ripe bananas; 1.5 tsp baking powder, 1 tsp vanilla, pinch of salt.

Heat oven to 180C/350F; grease and line a 23cm tin. Beat butter and sugar 3-4 min till pale. Add eggs one by one. Mash bananas with vanilla, stir in. Fold in flour, baking powder, salt; stop when flour is gone. Bake 55-65 min until a skewer comes out clean. Cool 10 min in tin, then on rack.

Variations: Chocolate-walnut: 100g choc chips, 80g walnuts. Spiced honey: half the sugar brown, 1 tsp cinnamon, nutmeg, drizzle 2 tbsp honey on top.

Tips: Moist crumb: black-spotted bananas, riper is moister; stop once flour is gone. Even rise: room-temperature ingredients, fully hot oven, don't open it for 30 min. Banana flavour: mash roughly with a fork, not a blender, so caramelised pieces survive; salt sharpens it.

Buttery, golden, moist, warm banana scent.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
