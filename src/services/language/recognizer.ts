import { vocabulary } from "@/data/vocabulary/vocabulary";
import type {
  Expectation,
  Match,
  RecognitionResult,
  Requirement,
  VocabularyConcept,
} from "@/types/language";
import { tokenize } from "./normalize";

const NEGATIONS = new Set([
  "no",
  "not",
  "dont",
  "without",
  "never",
  "cant",
  "cannot",
]);

export function createRecognizer(concepts: VocabularyConcept[]) {
  const byId = new Map(concepts.map((c) => [c.id, c]));
  const index = new Map<string, VocabularyConcept>(); // "private bathroom" -> concept
  let maxWords = 1;

  for (const concept of concepts) {
    for (const term of concept.terms) {
      const tokens = tokenize(term);
      const key = tokens.join(" ");
      const existing = index.get(key);
      if (existing && existing.id !== concept.id) {
        throw new Error(
          `Term "${term}" belongs to both ${existing.id} and ${concept.id}`,
        );
      }
      index.set(key, concept);
      maxWords = Math.max(maxWords, tokens.length);
    }
  }

  // Longest phrase first, so "king size bed" wins over "king size"
  function findMatchesInTokens(tokens: string[]): Match[] {
    const matches: Match[] = [];
    let i = 0;
    while (i < tokens.length) {
      let found = false;
      for (let len = Math.min(maxWords, tokens.length - i); len >= 1; len--) {
        const phrase = tokens.slice(i, i + len).join(" ");
        const concept = index.get(phrase);
        if (!concept) continue;

        const previous = tokens[i - 1];
        const hasNumber = previous !== undefined && /^\d+$/.test(previous);
        matches.push({
          conceptId: concept.id,
          matchedText: phrase,
          quantity:
            concept.countable && hasNumber ? Number(previous) : undefined,
        });
        i += len;
        found = true;
        break;
      }
      if (!found) i++;
    }
    return matches;
  }

  function findMatches(input: string): Match[] {
    return findMatchesInTokens(tokenize(input));
  }

  function recognize(
    input: string,
    expectation: Expectation,
  ): RecognitionResult {
    const tokens = tokenize(input);
    const matches = findMatchesInTokens(tokens);
    const missing: Requirement[] = [];
    const contradictions: Requirement[] = [];

    for (const req of expectation.requirements) {
      const hits = matches.filter((m) => req.anyOf.includes(m.conceptId));

      if (hits.length === 0) {
        // Said something from the same group (single room vs double room)? That's a contradiction.
        const firstId = req.anyOf[0];
        const group =
          firstId === undefined ? undefined : byId.get(firstId)?.group;
        const clash =
          group !== undefined &&
          matches.some((m) => byId.get(m.conceptId)?.group === group);
        if (clash) contradictions.push(req);
        else missing.push(req);
        continue;
      }

      if (req.quantity === undefined) continue;

      if (hits.some((h) => h.quantity === undefined)) {
        missing.push(req); // "nights" without a number
        continue;
      }

      const total = hits.reduce((sum, h) => sum + (h.quantity ?? 0), 0);
      if (total !== req.quantity) contradictions.push(req);
    }

    let status: RecognitionResult["status"];
    if (matches.length === 0) status = "unsupported";
    else if (tokens.some((t) => NEGATIONS.has(t))) status = "ambiguous";
    else if (contradictions.length > 0) status = "contradictory";
    else if (missing.length > 0) status = "incomplete";
    else status = "complete";

    return { status, matches, missing, contradictions };
  }

  return { recognize, findMatches, hasConcept: (id: string) => byId.has(id) };
}

export const recognizer = createRecognizer(vocabulary);
