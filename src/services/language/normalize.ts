const NUMBER_WORDS = new Map<string, number>(
  Object.entries({
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    thirteen: 13,
    fourteen: 14,
    fifteen: 15,
    sixteen: 16,
    seventeen: 17,
    eighteen: 18,
    nineteen: 19,
    twenty: 20,
    thirty: 30,
    forty: 40,
    fifty: 50,
    sixty: 60,
    seventy: 70,
    eighty: 80,
    ninety: 90,
  }),
);

const IRREGULAR_PLURALS = new Map([
  ["children", "child"],
  ["people", "person"],
]);

export function singularize(word: string): string {
  const irregular = IRREGULAR_PLURALS.get(word);
  if (irregular) return irregular;
  if (/^\d+$/.test(word)) return word;
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss"))
    return word.slice(0, -1);
  return word;
}

// "twenty" + "five" -> "25"
function combineNumbers(tokens: string[]): string[] {
  const result: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i] ?? "";
    const current = Number(token);
    const next = Number(tokens[i + 1]);
    const isTens =
      Number.isInteger(current) && current >= 20 && current % 10 === 0;
    const isUnit = Number.isInteger(next) && next >= 1 && next <= 9;
    if (isTens && isUnit) {
      result.push(String(current + next));
      i++;
    } else {
      result.push(token);
    }
  }
  return result;
}

export function tokenize(input: string): string[] {
  const cleaned = input
    .toLowerCase()
    .replace(/\$\s*(\d+(?:\.\d+)?)/g, "$1 dollar ") // "$80" -> "80 dollar"
    .replace(/['’]/g, "") // "don't" -> "dont"
    .replace(/[^a-z0-9.\s]/g, " ") // hyphens and punctuation -> spaces
    .replace(/(?<!\d)\.|\.(?!\d)/g, " "); // keep dots only inside numbers

  const words = cleaned.split(/\s+/).filter(Boolean);
  const normalized = words.map((word) => {
    const number = NUMBER_WORDS.get(word);
    return number !== undefined ? String(number) : singularize(word);
  });
  return combineNumbers(normalized);
}
