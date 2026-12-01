export const money = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: paise % 100 ? 2 : 0,
    maximumFractionDigits: paise % 100 ? 2 : 0,
  }).format(paise / 100);

/** Reads a rupee amount typed by a person; returns null when it is not a valid amount. */
export function rupeesToPaise(value: string): number | null {
  const text = value.trim().replace(/,/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;
  return Math.round(Number(text) * 100);
}
