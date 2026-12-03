// Segelas menenangkan tenggorokan; setetes di ponsel menuntut pemakaman beras.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const jawaban =
  "Tidak: segelas air cuma pelepas haus, setetes yang masuk HP harus dikubur semalaman di beras.";
const tujuan = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(tujuan, jawaban, "utf8");
chmodSync(tujuan, 0o644);
