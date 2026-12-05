import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line: string = "My Wi-Fi connects to everything except the internet, like buying a car that only honks: technically responsive, spiritually a scam.";
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n", "utf8");
