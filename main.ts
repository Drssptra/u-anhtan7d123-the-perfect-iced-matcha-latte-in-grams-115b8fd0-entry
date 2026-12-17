import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Iced Matcha Latte: sift 4 g ceremonial matcha into a bowl. Add 30 g water at 75°C; whisk in a fast M shape 30 seconds until glossy, fine-foamed, clump-free. Stir 10 g honey into 180 g cold milk until fully dissolved. Fill a tall glass with 120 g ice, add the sweet milk, then pour matcha slowly over a spoon's back so it layers green on white. Stir once, drink cold. Tip: ratio 1 g matcha to 45 g milk; water above 80°C scalds it bitter and dulls the color.";
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, text + "\n");
chmodSync(file, 0o644);
console.log(text);
