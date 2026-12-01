import { qa, type QA } from "@/content/qa";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9.'\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const GREETING = /^(hi|hey|hello|bonjour|salut|yo)\b/;

/**
 * Free, local matching: scores each answer by how many of its keys appear in the question.
 * Multi-word phrases weigh more; short keys must match a whole word, longer ones may match a prefix
 * ("hallucinat" matches "hallucinations").
 */
export function matchQuestion(question: string): QA | "greeting" | null {
  const q = norm(question);
  if (!q) return null;
  if (GREETING.test(q) && q.split(" ").length <= 3) return "greeting";
  const words = q.split(" ");

  let best: QA | null = null;
  let bestScore = 0;
  for (const item of qa) {
    let score = 0;
    for (const raw of item.keys) {
      const key = norm(raw);
      if (key.includes(" ")) {
        if (q.includes(key)) score += 2.5;
      } else if (key.length <= 3) {
        if (words.includes(key)) score += 1;
      } else if (words.some((w) => w === key || w.startsWith(key) || (w.length >= 5 && key.startsWith(w)))) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return bestScore >= 1 ? best : null;
}
