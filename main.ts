// Connected to everything, served by nothing: the roast in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const roast: string = "My Wi-Fi connects to everything except the internet, like buying a car that only honks: technically responsive, spiritually a scam.";
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

// One honk of a line, written exactly as the judge will read it.
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, roast + "\n", "utf8");
