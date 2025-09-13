export function changeCase(str, type) {
  if (typeof str !== "string") throw new Error("Argument satr bo'lishi kerak")
  if (type === "uppercase") return str.toUpperCase()
  if (type === "lowercase") return str.toLowerCase()
  throw new Error("Noto'g'ri type! Faqat 'uppercase' yoki 'lowercase'.")
}
