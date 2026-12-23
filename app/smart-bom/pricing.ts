export const products = [
  { id: "prep", name: "ClearPrep", description: "Prepares the tax return." },
  { id: "review", name: "Smart Review", description: "Reviews the tax return." },
  { id: "both", name: "ClearPrep + Smart Review", description: "Prepares the return, then reviews it." },
] as const;

export type Product = typeof products[number]["id"];
export const minimumForms = 3;

export function validFormCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= minimumForms;
}

export function isProduct(value: unknown): value is Product {
  return products.some(product => product.id === value);
}

export const levels = [
  { name: "Simple", description: "W-2 + 3 to 5 forms", range: "W-2 + 3–5", count: 5, limit: 5, slots: 5, prices: { prep: 12, review: 22, both: 32 } },
  { name: "Standard", description: "6 to 10 forms", range: "6–10", count: 8, limit: 10, slots: 5, prices: { prep: 20, review: 35, both: 49 } },
  { name: "Complex", description: "11 to 20 forms", range: "11–20", count: 15, limit: 20, slots: 10, prices: { prep: 35, review: 55, both: 79 } },
  { name: "Advanced", description: "21 or more forms", range: "21+", count: 21, limit: Infinity, slots: 10, prices: { prep: 55, review: 85, both: 120 } },
] as const;

export type Level = typeof levels[number];

export function complexityFor(count: number) {
  return levels.find(level => count <= level.limit) ?? levels[levels.length - 1];
}

const wholeDollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const dollarsAndCents = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function price(amount: number, cents = false) {
  const formatted = (cents ? dollarsAndCents : wholeDollars).format(Math.abs(amount));
  return amount < 0 ? "−" + formatted : formatted;
}

export function formCapacity(count: number, level: Level, product: Product) {
  const next = levels[levels.indexOf(level) + 1];
  if (next === undefined) return "This price covers returns with 21 or more forms.";

  const remaining = level.limit - count;
  const room = remaining === 0
    ? "You’re at the form limit for this price."
    : `Room for ${remaining} more ${remaining === 1 ? "form" : "forms"} at this price.`;
  return `${room} From ${level.limit + 1} forms the price is ${price(next.prices[product])}.`;
}

export function billItems(level: Level, product: Product) {
  const { prep, review, both } = level.prices;
  return [
    ...(product !== "review" ? [{ name: "ClearPrep", description: "Tax preparation", amount: prep }] : []),
    ...(product !== "prep" ? [{ name: "Smart Review", description: "Tax review", amount: review }] : []),
    ...(product === "both" ? [{ name: "Bundle saving", description: "For taking both", amount: both - prep - review }] : []),
  ];
}

export const includedForms = [
  ["Form W-2", 0],
  ["Schedule A", 0],
  ["Schedule B", 0],
  ["Schedule D up to 25 transactions", 1],
  ["Schedule D above 25 transactions", 2],
  ["Schedule C", 2],
  ["Schedule E", 1],
  ["Schedule K-1 (1041, 1065, 1120)", 2],
  ["Form 4562", 2],
  ["Form 8283 (page 1)", 0],
  ["Form 8283 (page 2)", 1],
  ["Form 8829", 2],
  ["Form 8867", 2],
  ["Form 8917", 2],
  ["Form 8812", 2],
  ["Form 8867 (repeated)", 2],
] as const;
