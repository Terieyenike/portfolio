import { currencies, intents } from "../data/contact";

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
        const number = Number(amount);
        if (!Number.isFinite(number) || number < 0) throw new Error("Enter a valid budget.");
        return new Intl.NumberFormat("en-US", { style: "currency", currency: code, currencyDisplay: "symbol", maximumFractionDigits: 2 }).format(number);
      };
      if (minimum && maximum && Number(maximum) < Number(minimum)) throw new Error("Invalid budget range.");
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
