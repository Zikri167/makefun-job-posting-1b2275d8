import { mkdirSync, writeFileSync } from "node:fs";

const line = "Competitive salary: it competes with your rent every month — and loses.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
