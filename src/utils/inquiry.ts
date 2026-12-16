import { currencies, intents } from "../data/contact";

// Accept ordinary amounts with optional thousands separators and up to two decimals.
export function parseBudgetAmount(value: string): number | null {
  const text = value.trim();
  if (!text) return null;
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(text)) return NaN;
  const amount = Number(text.replace(/,/g, ""));
  return Number.isFinite(amount) && amount <= 1_000_000_000 ? amount : NaN;
}

/** Keep the readable fallback and mailto body identical, including currency. */
export function prepareInquiry(values: FormData) {
  const read = (key: string) => String(values.get(key) || "").trim();
  const intent = intents.find((item) => item.value === read("intent"));
  if (!intent) throw new Error("Choose an inquiry intent.");
  const subject = `${intent.label} — portfolio inquiry`;
  const lines = [`Your name: ${read("name")}`, `Your email: ${read("email")}`];
  for (const field of intent.fields) {
    const label = field.label.replace(/ \(optional\)$/, "");
    if (field.type === "budget") {
      const code = read(`${field.name}Currency`) || "USD";
      if (!currencies.some((currency) => currency.code === code)) throw new Error("Choose a supported currency.");
      const minimum = read(`${field.name}Min`);
      const maximum = read(`${field.name}Max`);
      const format = (amount: string) => {
        const number = parseBudgetAmount(amount);
        if (number === null || !Number.isFinite(number)) throw new Error("Enter a valid budget.");
        return new Intl.NumberFormat("en-US", { style: "currency", currency: code, currencyDisplay: "symbol", maximumFractionDigits: 2 }).format(number);
      };
      if (minimum && maximum && parseBudgetAmount(maximum)! < parseBudgetAmount(minimum)!) throw new Error("Invalid budget range.");
      const budget = minimum && maximum ? `${format(minimum)}–${format(maximum)}`
        : minimum ? `From ${format(minimum)}` : maximum ? `Up to ${format(maximum)}` : "To be discussed";
      lines.push(`${label}: ${budget} (${code})`);
    } else if (read(field.name)) {
      lines.push(`${label}: ${read(field.name)}`);
    }
  }
  lines.push(`What would you like to work on?: ${read("message")}`);
  return { subject, body: lines.join("\n\n") };
}
