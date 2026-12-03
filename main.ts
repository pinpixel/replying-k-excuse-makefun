import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line excuse for replying "k" to a
// three-paragraph message.
const line =
  "Sorry — 'k' was all my thumbs could manage after your three paragraphs emotionally waterboarded me. I read every single word; I just needed a moment to become a worse friend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
