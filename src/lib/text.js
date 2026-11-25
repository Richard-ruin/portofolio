export function pick(value, lang) {
  if (value == null) return "";
  return typeof value === "string" ? value : value[lang] ?? value.id ?? "";
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}
