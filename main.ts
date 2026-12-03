import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Satu baris jawaban: segelas cuma pelepas haus, setetes di HP dikubur di beras.
const line =
  "Tidak: segelas air cuma pelepas haus, setetes yang masuk HP harus dikubur semalaman di beras.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
